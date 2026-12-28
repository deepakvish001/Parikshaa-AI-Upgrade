Ek plant nursery ko bina tag ka ek chhota paudha mila hai. Uske paas `n` aise paudhe hain jinki tray pata hai, isliye wo sabse milte-julte paudhe dekhti hai aur unse vote karwati hai.

Har paudha `d` naap ki ek row hai, millimetre mein: sirf height (`d = 1`), ya height aur patte ki chaudai (`d = 2`). Do paudhe milte-julte hain jab unki rows ke beech ki **distance** chhoti ho. Jaani hui row $x$ aur khoye paudhe $q$ ke liye:

$$\text{dist}(x, q) = \sqrt{\sum_{j=1}^{d} (x_j - q_j)^2}$$

Shabdon mein: har naap ko ghatao, square karo, jodo, phir root lo.

1. Sabse chhoti distance wale `k` jaane hue paudhe dhoondho. Do paudhe barabar door hon, to **chhote row index** wala pehle aata hai.
2. In `k` mein se har ek apni tray ko ek vote deta hai.
3. Sabse zyada vote wali tray jeetti hai. Vote barabar hon, to **sabse chhota tray number** jeetta hai.

**`tray_for(X, tray, q, k)` likho.** `X` shape `(n, d)` ka integer array hai, `tray` length `n` ka integer array, aur `q` length `d` ka integer array. Jeetne wali tray aur uske votes ki ginti return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
