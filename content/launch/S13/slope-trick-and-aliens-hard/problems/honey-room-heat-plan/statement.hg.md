**Har batch ke liye `1` se `10^6` tak ka integer temperature aise chuno ki kul loss sabse kam ho, aur loss aur temperatures print karo.** `n` batches ek ke baad ek garam room se guzarte hain.

- Batch `i` ke liye `best[i]` sabse achha; har degree upar ya neeche ke `weight[i]` rupaye.
- Pehla temperature muft chunna hai.
- Batch `i` aur `i+1` ke beech har degree change ke `change[i]` rupaye.

Sabse kam loss wala koi bhi plan chalega.

`heatPlan(n, best, weight, change)` likho (Python aur C me: `heat_plan`) jo `n` temperatures lautaye.
