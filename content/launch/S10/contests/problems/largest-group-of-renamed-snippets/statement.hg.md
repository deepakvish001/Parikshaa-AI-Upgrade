Length `m` ke snippets ka wo sabse bada group dhundo jo variables rename karne par same ho jaate hain.

File `n` tokens ki row hai. **Positive** token `v` id `v` wala variable hai. **Negative** token keyword ya operator hai. *Snippet* theek `m` lagataar tokens ka block hai.

Do snippets **clones** hain agar variable ids ki one-to-one mapping pehle ko doosre me badal de:

- do alag variables ko kabhi same naya naam nahi milta;
- keywords rename nahi hote: jahan ek snippet me keyword hai, doosre me wahi keyword hai;
- snippet khud ka clone hai.

**Sabse bade clone group ka size, aur us size ke group ka sabse chhota start position print karo.** Positions 1 se shuru hain. Snippets overlap kar sakte hain.

Function `cloneGroup(n, m, code)` likho (Python aur C me: `clone_group`).
