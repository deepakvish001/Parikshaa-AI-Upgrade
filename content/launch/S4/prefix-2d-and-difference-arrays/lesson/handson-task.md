A quiz league has `n` players. Player `i` starts with `a[i]` points. Then there are `m` rounds. In each round, every player from `l` to `r` gets `x` points. A negative `x` is a penalty. Print the points of every player after all rounds.

Read `n` and `m` (1 ≤ n, m ≤ 2 · 10^5). Then read `n` integers `a[1..n]`, each with |a[i]| ≤ 10^9. Then read `m` lines, each `l r x` with 1 ≤ l ≤ r ≤ n and |x| ≤ 10^9. Print the `n` final values on 1 line, separated by spaces.

A loop over each round is too slow when both `n` and `m` are 2 · 10^5. Use a difference array: O(1) per round, then 1 pass. Watch 3 things: player `r` is inside the round, a round can end at player `n`, and the points can pass 2^31.

For `6 3`, the points `10 0 25 5 0 12` and the rounds `2 5 4`, `1 3 -3`, `4 6 10`, print `7 1 26 19 14 22`.
