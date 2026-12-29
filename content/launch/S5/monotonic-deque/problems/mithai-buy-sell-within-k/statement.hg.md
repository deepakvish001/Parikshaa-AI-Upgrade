Tumhe `n` dino ke khoya ke daam `p[1], ..., p[n]` diye hain. Theek **ek trade** karo: din `i` par khareedo aur baad ke din `j` par becho, jahan

- `1 ≤ j − i ≤ k` (usi din nahi);
- profit `p[j] − p[i]`, jo negative ho sakta hai.

**Sabse bada profit print karo.** Har allowed trade ghaata ho to sabse chhota ghaata negative number me print karo.

Input me `t` test cases hain; har ek ka jawab alag do. `bestTrade(p, k)` function likho (Python aur C me: `best_trade`) jo ek case ka jawab lautaaye. `n` aur `k` dono `10^5` ke paas hon to har bechne wale din ke liye saare `k` khareedne wale din check karna bahut slow hai.
