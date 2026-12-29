Har naye niyam ke baad un flower beds ke groups gino jinme same phool lagna zaroori hai.

- Gol garden me `m = p^k` beds hain, `0` se `m - 1`, `p` odd prime.
- `n` din tak har din ek naya niyam aata hai. Din `i` ka niyam ek number `a_i` hai jo `p` se divide nahi hota: har bed `x` ke liye beds `x` aur `(a_i · x) mod m` me same phool.
- Purane niyam lagu rehte hain. Niyamon ki chain se jude beds ka phool same, aur wo ek **group** hain.

**Har din ke baad groups ki ginti batao** (yahi alag phoolon ki sabse badi mumkin ginti hai).

Function `groupCounts(p, k, rules)` likho (Python aur C me: `group_counts`) jo `n` counts kram me lautaye.
