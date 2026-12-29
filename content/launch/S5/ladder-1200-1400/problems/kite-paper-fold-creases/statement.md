A paper strip is folded in half `n` times the same way and opened. It now has `2^n − 1` creases, each a valley `V` or a mountain `M`. The pattern `S(k)` after `k` folds, read left to right, follows this rule:

- `S(1)` is a single `V`;
- `S(k + 1)` is `S(k)`, then one `V`, then `S(k)` read **backwards** with every `V` turned into `M` and every `M` into `V`.

So `S(2) = VVM` and `S(3) = VVMVVMM`.

You get `q` questions, each with `n` and a position `p` (counting from 1). **For each question, print the crease at position `p` of `S(n)`, and how many `V` creases are among the first `p` creases.**

For example, in `S(3)` position 6 is `M`, and the first 6 creases `VVMVVM` have 4 `V`.

Write a recursive function `crease(n, p)` that returns both answers. `n` can be 60, so `S(n)` has more than `10^18` creases: you cannot build it. Positions and counts need 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
