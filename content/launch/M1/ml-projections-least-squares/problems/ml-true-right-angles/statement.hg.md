Ek sound app har chhoti dhun ko `d` numbers ki ek row mein rakhti hai. Do dhunein **ek doosre ko nahi chhedti** jab unki rows right angle par hon: tab ek ko tez ya dheema karo to doosri par asar nahi hota.

Do rows $a$ aur $b$ bilkul right angle par hain jab unka dot product $a \cdot b$ 0 ho. Record kiye numbers itne saaf nahi hote, isliye app ek chhoti chhoot `tol` deti hai, jo dono rows ki lambai ke hisaab se naapi jaati hai:

$$|a \cdot b| \le \text{tol} \cdot \|a\| \cdot \|b\|$$

Yahan $\|a\|$ row ki lambai hai, yaani uske squares ke sum ka root. Ek dhun doosri se das lakh guna tez record ho sakti hai; isse jawab nahi badalna chahiye.

**`quiet_pairs(rows, tol)` likho.** `rows` shape `(n, d)` ka float array hai. Return karo ki alag alag rows ke kitne pairs ye test paas karte hain. Har pair **ek baar** gino. Sirf zeros wali row khamoshi hai: uski koi disha nahi, isliye wo **kisi** pair mein nahi hai. `rows` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
