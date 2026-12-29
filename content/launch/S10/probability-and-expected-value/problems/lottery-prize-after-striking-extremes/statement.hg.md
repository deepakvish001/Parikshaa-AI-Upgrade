`k` random tickets me se ek sabse chhota aur ek sabse bada hatane ke baad expected range nikaalo.

`n` tickets hain, ticket `i` par number `a_i`. `k` alag tickets nikalte hain; `k` ka har set barabar chance wala hai.

Phir sabse chhote number wala **ek** ticket aur sabse bade wala **ek** kaat diya jaata hai. Prize bache `k - 2` tickets ka sabse bada minus sabse chhota number hai.

**Expected prize modulo `998244353` lautao.** Jawab fraction `P/Q` hai; `P · Q^(-1) mod 998244353` print karo.

Function `expectedPrize(k, a)` likho (Python aur C me: `expected_prize`).
