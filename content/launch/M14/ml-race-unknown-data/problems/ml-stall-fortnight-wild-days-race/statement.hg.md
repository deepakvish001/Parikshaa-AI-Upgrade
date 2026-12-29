Banana stall ki pichhli `n` din ki sales se **agle 14 din ki sales forecast karo**.

**`next_fortnight(sales)` likho.** `sales` `n` daily sales ka float array, purana pehle. Din $n+1$ se $n+14$ ki expected sales ke 14 numbers return karo; whole hona zaroori nahi.

Data ke baare mein: kuch weekdays hamesha behtar hote hain, aur mahino mein stall dheere badhta ya ghatta hai. Kuch din ajeeb hain: tyohaar ya shaadi par sales kai guna, baarish ya strike par zero. In dinon ka koi calendar nahi, aur ek aakhri hafte mein bhi ho sakta hai. Agle 14 din mein aisa koi nahi.

Tumhare $\hat y_h$ aur asli $y_h$ ho to:

$$E = \frac{\sum_{h=1}^{14} |\hat y_h - y_h|}{\sum_{h=1}^{14} y_h}$$

**Bar: file ke cases par $E$ ka mean zyada se zyada `0.06`.** Asli sales thodi hilti hain, isliye 0 mumkin nahi. Koi bhi method chalega; output match hona zaroori nahi. Har case alag stall.
