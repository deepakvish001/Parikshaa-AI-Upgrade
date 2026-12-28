Ek teacher ke paas `m` purani answer sheets hain jo bachchon ke saath discuss ho chuki hain, aur `n` nayi. Har sheet `d` marks ki list hai, har question ka ek. Har nayi sheet ke liye unhe wo purani sheet chahiye jo **sabse milti julti** ho, taaki wahi remarks kaam aa jaayein.

Do sheets $a$ aur $b$ "kitni door" hain, ye **Euclidean distance** se naapte hain: har question ka gap lo, square karo, squares jodo, root lo:

$$\text{dist}(a, b) = \sqrt{\sum_{q=1}^{d} (a_q - b_q)^2}$$

Yahan $a_q$ sheet $a$ ka question $q$ ka mark hai. Barabar sheets ki distance 0 hoti hai.

**`closest_sheet(new, old)` likho.** `new` ka shape `(n, d)` hai aur `old` ka `(m, d)`; dono mein whole numbers floats ki tarah hain. Shape `(n,)` ke do arrays return karo: sabse paas wali purani sheet ka row number (rows 0 se ginte hain) aur uski distance. Agar kai purani sheets barabar paas hon, to **sabse chhota** row number lo.

**Memory ka dhyan rakho.** 2000 purani sheets, 1800 nayi aur 100 questions ho sakte hain. Har nayi sheet, purani sheet aur question ke liye ek number wale array ko lagbhag 2.9 GB chahiye. Program 512 MB use kar sakta hai. Shape `(n, m)` ki table aaram se aa jaati hai.

**Time ka bhi dhyan rakho.** In sizes par 360 million gaps bante hain, har ek par plain Python loop chalane ke liye bahut zyada.
