Cyber crime cell ne `n` gol cipher discs pakdi hain. Har disc ke kinare par `0` se `k − 1` tak ke numbers likhe hain, aur alag discs ki length alag ho sakti hai.

Do discs **match** karti hain agar pehli ko in steps se bilkul doosri jaisa padha ja sake:

- disc ghumao, taaki padhna kisi bhi position se shuru ho;
- disc palat do, taaki numbers ulti direction me padhe jayen;
- disc ke har number me ek hi value jodo, modulo `k`.

**Match karne wale disc pairs `(i, j)` gino jahan `i < j` ho.**

Function `matchingPairs(k, discs)` likho (Python aur C me: `matching_pairs`) jo ye ginti lautaye.
