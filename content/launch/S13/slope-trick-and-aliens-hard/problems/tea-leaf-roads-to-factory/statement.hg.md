Chai ki factory jagah `1` par hai. Baaki jagah `2..n` collection points hain. Har collection point `i` se theek ek road aage jaata hai, jagah `parent[i]` tak, aur saari pattiyan inhi roads se factory tak jaati hain.

Har jagah `i` ke paas apni `stock[i]` kg pattiyan hain. Factory unke har kg se `price[i]` rupaye kamaati hai, aur `0` se `stock[i]` tak kitne bhi poore kg bheje ja sakte hain. Jagah `i` se jagah `parent[i]` wale road par jaane wale har kg ka cost `toll[i]` rupaye hai. Contracts ki wajah se is road par kul kam se kam `low[i]` aur zyada se zyada `high[i]` kg jaana chahiye. Isme jagah `i` ki pattiyan aur doosri jagahon se wahan pahunchne wali saari pattiyan shaamil hain. Bheja gaya har kg factory tak poora jaata hai.

**Sabse bada possible profit nikaalo: factory ki kamaai minus saare tolls.** Ye negative ho sakta hai. Agar saare contracts nahi nibhaye ja sakte, to `IMPOSSIBLE` print karo.

Function `leafProfit(n, stock, price, parent, toll, low, high)` likho (Python aur C me: `leaf_profit`) jo profit ya impossible ka nishaan lautaye.
