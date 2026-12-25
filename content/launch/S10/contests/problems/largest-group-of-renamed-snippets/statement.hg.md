Ek software office ka code review tool file ko `n` tokens ki line ki tarah padhta hai. **Positive** token `v` matlab id `v` wala variable. **Negative** token matlab koi keyword ya operator.

*Snippet* matlab lagataar theek `m` tokens ka block. Do snippets **clones** hain agar variables ke naam badalkar ek ko doosra banaya ja sake: variable ids ki ek one-to-one mapping ho jo pehle snippet ko doosre me badal de. Yaani do alag variables ko kabhi ek hi naya naam nahi mil sakta. Keywords ka naam kabhi nahi badalta: jahan ek snippet me keyword hai, wahan doosre me bhi wahi keyword hona chahiye. Har snippet khud ka clone hai.

**Snippets ka sabse bada group dhundho jisme sab ek doosre ke clones hon. Uska size aur wo sabse chhoti start position print karo jo us size ke kisi group me aati hai.** Positions 1 se shuru hoti hain. Snippets overlap kar sakte hain.

Function `cloneGroup(n, m, code)` likho (Python aur C me: `clone_group`).
