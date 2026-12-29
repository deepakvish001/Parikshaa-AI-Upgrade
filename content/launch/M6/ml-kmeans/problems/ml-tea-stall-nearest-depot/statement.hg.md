Har chai stall ke liye sabse paas wala doodh depot nikaalo, yaani k-means ka assignment step.

Har jagah do poore numbers `x` aur `y` wala point hai. Depots ko **squared distance** se compare karo: stall $(x, y)$ aur depot $(a, b)$ ke liye

$$D = (x - a)^2 + (y - b)^2$$

Sabse chhote $D$ wala depot map par bhi sabse paas hota hai, isliye square root ki zaroorat nahi.

**`nearest_depot(stalls, depots)` likho.** `stalls` `(n, 2)` shape ka whole-number array hai, har row ek stall, aur `depots` `(k, 2)` shape ka. **`n` poore numbers return karo:** har stall ke sabse paas depot ka row number, `0` se. Kai depot barabar paas hon to **sabse chhota row number** chuno.
