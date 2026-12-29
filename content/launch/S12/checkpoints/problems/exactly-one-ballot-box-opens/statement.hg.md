**Wo teams gino jo do ballot box, codes `a` aur `b` wale, me se theek ek khol sakti hain.**

- `n` clerks ek line me khade hain.
- Box me 30 latches hain. `i`-wen clerk ki chaabi unme se kuch ko palatti hai: number `key[i]` ka bit `j` 1 hai agar chaabi latch `j` palatti hai.
- **Team** matlab lagataar clerks ka ek block `l, l+1, ..., r`.
- Team code `x` wala box **khol sakti hai** agar wo apne **kam se kam ek** clerk chun sake, har ek zyada se zyada ek baar, taaki unki keys ka XOR theek `x` ho.
- Code `0` bhi ho sakta hai: tab chuni hui keys ek doosre ko kaat deni chahiye.

Function `oneBoxBlocks(n, a, b, key)` likho (Python aur C me: `one_box_blocks`) jo ye ginti lautaye.
