Har nayi answer sheet ke liye wo purani sheet dhundo jiski Euclidean distance sabse kam ho.

Sheet `d` marks ki list hai, har sawaal ka ek. `m` purani sheets aur `n` nayi hain. Sheets $a$ aur $b$ ke beech doori hai

$$\text{dist}(a, b) = \sqrt{\sum_{q=1}^{d} (a_q - b_q)^2}$$

Yahan $a_q$ sheet $a$ ke sawaal $q$ ke marks hain. Barabar sheets ki doori 0 hai.

**`closest_sheet(new, old)` likho.** `new` ki shape `(n, d)` aur `old` ki `(m, d)` hai; dono me poore numbers floats ke roop me hain.

**Shape `(n,)` ke do arrays return karo:** sabse paas wali purani sheet ka row number (rows 0 se) aur uski doori. Kai sheets barabar paas hon to **sabse chhota** row number lo.

**Memory ka dhyan rakho.** 2000 purani sheets, 1800 nayi aur 100 sawaal ho sakte hain. Har nayi sheet, purani sheet aur sawaal ke liye ek number wale array ko lagbhag 2.9 GB chahiye; program 512 MB le sakta hai. `(n, m)` shape ki table aaram se aa jaati hai.

**Time ka bhi dhyan rakho.** In sizes me 360 million gaps bante hain, har ek par seedha Python loop bahut dheema hai.
