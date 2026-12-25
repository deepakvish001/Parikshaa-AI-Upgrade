Ek lottery drum me `n` tickets hain, aur ticket `i` par number `a_i` hai. Organiser `k` alag tickets nikalta hai; `k` tickets ka har set equally likely hai.

Phir wo nikle hue tickets me se sabse chhote number wala **ek** ticket aur sabse bade number wala **ek** ticket kaat deta hai. Bache hue `k - 2` tickets ke sabse bade number me se sabse chhota number ghatao, wahi prize hai.

**Expected prize nikalo**, modulo `998244353`. Jawab ek fraction `P/Q` hai; `P · Q^(-1) mod 998244353` print karo.

Function `expectedPrize(k, a)` likho (Python aur C me: `expected_prize`) jo ye value lautaye.
