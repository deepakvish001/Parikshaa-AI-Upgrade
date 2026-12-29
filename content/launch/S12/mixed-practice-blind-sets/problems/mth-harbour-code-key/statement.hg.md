**`m`-vi sabse chhoti calm key batao.** Agar calm keys `m` se kam hain, to jawab `-1`.

- `n` signal numbers hain, `a[1]` se `a[n]`.
- **Key** `x` `0` se `2^30 - 1` tak ka poora number hai. Us se log `b[i] = a[i] XOR x` banta hai.
- **Fall** wo jagah hai jahan `b[i] > b[i+1]` ho.
- Key **calm** hai agar uske log me **zyada se zyada `k` falls** hon.

Function `mthKey(a, k, m)` likho (Python aur C me: `mth_key`) jo ye lautaye.
