**Pairs ki expected ginti batao, modulo `998244353`.** Market me jagahein `r` rows aur `c` columns me hain. Jagah `(i, j)` par `open[i][j]` percent chance se trader aata hai, baaki se independent.

Side share karne wali jagahon ke do traders **pair** bana sakte hain (ek taraazu). Ek trader zyada se zyada ek pair me. Sabke aane par **jitne zyada ho sakein utne pairs** bante hain.

Value fraction `P / Q` hai. `P * Q^(-1)` ko `998244353` modulo me print karo, jahan `Q^(-1)` wo number hai jiska `Q` se product `1` remainder de.

`expectedPairs(r, c, open)` likho (Python aur C me: `expected_pairs`) jo ye number lautaye.
