Ek mausam office apne baarish ke forecast ko usme banaawati galtiyan jod kar test karta hai. Ye errors diye gaye `mean` aur `sd` (standard deviation) wali bell curve par hone chahiye. Office inhe saade draws se banata hai, yaani 0 se 1 tak barabar phaile numbers se, ek baar mein do. Draws ke ek jod $(u, v)$ ke liye uska plan:

1. Ek sapaat map par ek point socho, jiska centre $(0, 0)$ par hai. Centre se uski doori $R$ wo number $r \ge 0$ hai jiske liye chance $1 - e^{-r^2/2}$ barabar $u$ ho. Isliye $u = 0$ point ko centre par rakhta hai.
2. Disha ek poore chakkar ka $v$ hissa hai, positive x-axis se positive y-axis ki taraf gina hua. Isliye $v = 0.25$ seedha upar dikhata hai.
3. Point ke $x$ aur $y$ do saade errors hain, mean 0 aur sd 1 wale. Har ek ko chahiye wale `sd` tak kheencho, phir `mean` se khiskao.

**Starter ka function `rain_errors(u, v, mean, sd, n)` yahi karne ke liye hai, par uske errors galat hain. Use theek karo.** `u` aur `v` 1-D float arrays hain, har jod ke liye ek value. `n` errors is kram mein return karo: jod 1 ka $x$, jod 1 ka $y$, jod 2 ka $x$, aur aage. `n` odd ho to aakhri $y$ chhod diya jaata hai.

Office ne ye dekha:

- `mean` 0 ho to jod ka doosra error kabhi 0 se neeche nahi gaya;
- kabhi kabhi error `inf` ya `nan` aaya;
- `mean` kuch aur ho to `sd` badalte hi errors ka beech bhi khisak gaya.

Galti ek se zyada ho sakti hai. Inputs ko mat badalna. Function ke aas paas ka program sahi hai.
