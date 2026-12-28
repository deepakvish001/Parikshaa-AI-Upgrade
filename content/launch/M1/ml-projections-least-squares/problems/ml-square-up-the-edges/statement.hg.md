Ek carpenter ke drawing program ko tedhe frame ke kinare arrows ke roop mein milte hain, table ke har **column** mein ek arrow. Use iski jagah saaf kinare chahiye: har ek ki lambai 1 ho, aur har ek baaki sab se right angle par ho.

Wo columns par baayein se daayein jaata hai aur unka kram kabhi nahi badalta. Ek column $a$ ke liye:

- Ab tak rakhe saaf kinare jo kuch pehle se samjha dete hain wo hata do, yaani $a$ ki har ek par parchhai. Jo bacha use $r$ kaho. Wo un sabse right angle par hai.
- Agar $\|r\| \le 10^{-9} \cdot \|a\|$, to column koi nayi disha nahi laata aur **chhod** diya jaata hai. Zeros wala column bhi chhod diya jaata hai.
- Nahi to naya saaf kinara $r / \|r\|$ hai. Uski disha $r$ wali hi rehti hai, isliye uska sign tay hai.

**`square_up(edges)` likho.** `edges` shape `(m, n)` ka float array hai. Saaf kinare shape `(m, r)` ke array ke columns mein return karo, aur saath mein rakhe gaye `r` columns ke numbers ki list, 0 se ginte hue. Agar sab chhod diye jaayein, to `r` 0 hai.

Kinare alag alag units mein bane ho sakte hain, isliye ek column apne padosi se das lakh guna lamba ho sakta hai. Har column sirf **apni** lambai ke saamne jaancha jaata hai.

`np.linalg.qr` jaise taiyaar functions chalenge, par wo koi column nahi chhodta aur signs apne hisaab se chunta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
