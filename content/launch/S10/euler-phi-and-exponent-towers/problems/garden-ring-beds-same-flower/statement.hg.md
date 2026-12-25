Ek gol bagiche me `m = p^k` phoolon ki kyariyan hain, number `0` se `m - 1`, jahan `p` ek odd prime hai. Head mali `n` din tak har din ek naya **niyam** deta hai. Din `i` ka niyam ek number `a_i` hai jo `p` se divide nahi hota. Niyam kehta hai: har kyari `x` ke liye, kyari `x` aur kyari `(a_i · x) mod m` me ek hi phool ugna chahiye.

Purane niyam lagu rehte hain. Isliye niyamon ki chain se judi saari kyariyon me ek hi phool ugega, aur wo ek **group** banati hain.

**Har din ke baad groups ki ginti batao.** Yahi bagiche me alag phoolon ki sabse badi ginti bhi hai.

Function `groupCounts(p, k, rules)` likho (Python aur C me: `group_counts`) jo `n` gintiyan kram se lautaye.
