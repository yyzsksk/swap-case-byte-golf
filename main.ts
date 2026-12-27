import fs from"fs"
for(let n of fs.readdirSync("input"))fs.writeFileSync("output/"+n.replace("in","out"),fs.readFileSync("input/"+n).map(c=>(c|32)-97>>>0<26?c^32:c))
