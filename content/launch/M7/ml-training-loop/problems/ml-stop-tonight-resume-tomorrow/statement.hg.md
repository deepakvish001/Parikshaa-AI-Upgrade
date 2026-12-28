Pottery class mein raat ko bijli chali jaati hai, aur wahan training karne wala computer bhi band ho jaata hai. Agle din run aise chalna chahiye **jaise kuch hua hi nahi**: har step ke baad wahi weights, aakhri decimal tak.

Starter mein class `Run` di hai. Wo $\hat{y} = X w$ ko chhote batches, momentum, dheere garam hote rate aur har epoch mein naye shuffle ke saath fit karti hai, aur apne best epoch ke weights yaad rakhti hai. `run.step()` ek batch karta hai. Class ko dhyan se padho: ek step uske kaunse fields badalta hai?

**Do functions likho.**

1. `pack(run)` ek dictionary return karta hai jismein baad mein aage badhne ke liye zaroori sab kuch hai. Dictionary `json.dumps` se text file mein likhi jaayegi, isliye usmein sirf plain Python numbers, strings, booleans, lists aur dictionaries ho sakti hain, arrays nahi. Ye is pal ki photo hai: run iske baad bhi chalta hai, aur photo uske saath badalni nahi chahiye.
2. `unpack(state, X, y, settings)` ko file se wahi dictionary, wahi data aur wahi settings milti hain, aur wo ek `Run` return karta hai jo photo se aage badhta hai. `Run(X, y, **settings)` aisa run banata hai jo ekdum shuruaat par khada hai.

`X`, `y` aur `settings` doosri disk par safe hain; unhe pack mat karo. Python ka `json` har float ko bilkul waisa hi rakhta hai, `inf` ko bhi.

Functions ke aas paas ka program `k` baar bijli kaatta hai. Har baar wo step `save` tak jaata hai, `pack` bulata hai, step `crash` tak chalta hai aur run ko phenk deta hai. Phir `unpack` bulata hai aur step `save` se aage badhta hai. Ant mein wo step `total` tak chalta hai.
