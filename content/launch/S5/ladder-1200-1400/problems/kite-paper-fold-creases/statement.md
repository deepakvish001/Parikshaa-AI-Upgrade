Before Makar Sankranti, Salim chacha in Ahmedabad cuts kite paper from long strips. To mark the strips, he folds a strip in half `n` times, always the same way, and then opens it. The strip now has `2^n − 1` creases in a row. Each crease points either down, a **valley** `V`, or up, a **mountain** `M`.

Salim chacha has noticed the rule behind the pattern. Call the pattern after `k` folds `S(k)`, read from left to right:

- `S(1)` is a single `V`;
- `S(k + 1)` is `S(k)`, then one `V` in the middle, then `S(k)` read **backwards** with every `V` turned into `M` and every `M` turned into `V`.

So `S(2) = VVM` and `S(3) = VVMVVMM`.

His nephew Arif asks `q` questions. Each question gives `n` and a position `p` (counting from 1). **For each question, print the crease at position `p` of `S(n)`, and how many `V` creases there are among the first `p` creases of `S(n)`.**

For example, `S(3) = VVMVVMM`: position 6 is `M`, and the first 6 creases `VVMVVM` have 4 `V`.

Write a recursive function `crease(n, p)` that returns both answers. `n` can be 60, so `S(n)` has more than `10^18` creases: you cannot build it. Positions and counts need 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
