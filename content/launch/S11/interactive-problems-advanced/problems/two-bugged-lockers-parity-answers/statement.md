A detective knows that exactly two of the lockers `1` to `n` have a hidden microphone. Call their numbers `p` and `q`, with `p < q`.

The scanner answers only one kind of question. `ask(l, r, bit)` looks at the lockers numbered `l` to `r`. If `bit` is `-1` it looks at all of them; otherwise only at those whose number has bit number `bit` set (bit `0` is the lowest). It returns `1` if the number of bugged lockers among them is **odd**, and `0` if it is even. So it cannot tell 0 bugs from 2 bugs.

**Find `p` and `q`.** Let `B` be the number of bits of `n` in binary (for `n = 10` that is `4`). For one room you may call `ask` at most `2 * B` times, or the program ends with `Too many questions`.

Write the function `findPair(n)` (in Python and C: `find_pair`) that returns `p` and `q`. The judge runs it once for each of `t` rooms.
