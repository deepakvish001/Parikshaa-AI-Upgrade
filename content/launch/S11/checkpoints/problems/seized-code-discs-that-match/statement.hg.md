Match karne wale disc pairs `(i, j)` gino jahan `i < j` ho.

- `n` gol discs hain. Har ek ke kinare par `0` se `k − 1` tak ke numbers hain, aur discs ki length alag ho sakti hai.
- Do discs **match** karti hain agar pehli ko in steps se bilkul doosri jaisa padha ja sake:
  - disc ghumao, taaki padhna kisi bhi position se shuru ho;
  - disc palat do, taaki numbers ulti direction me padhe jayen;
  - disc ke har number me ek hi value jodo, modulo `k`.

Function `matchingPairs(k, discs)` likho (Python aur C me: `matching_pairs`). **Matching pairs ki ginti return karo.**
