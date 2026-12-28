Ek office apne forms ko grey image ki tarah scan karta hai aur unme ek chhota nishaan dhoondhta hai. Uske paas numbers ki ek chhoti table hai, **kernel**, jise wo mohar ki tarah image par sarkata hai.

Ek step aisa hai. Kernel ko image par aise rakho ki kernel ka har number image ke ek number ko dhake. Har dhake hue jode ko multiply karo aur saare products jod do. Wahi ek sum output ka ek number hai. Jaise kernel ki row `2 -1` ko image ki row `5 3` par rakhne se $2 \cdot 5 + (-1) \cdot 3 = 7$ milta hai.

Phir kernel ko ek jagah daayein sarkao aur yahi dobara karo. Row khatam ho to wapas baayein jao aur ek row neeche aao. Kernel kabhi image ke border se bahar nahi latakta. Output ka layout bhi wahi rehta hai: jagah jitni daayein, number utna daayein.

Image $X$ ka size $H \times W$ aur kernel $K$ ka size $k_h \times k_w$ ho, ginti 0 se ho, to:

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot X[r + i, c + j]$$

$Y$ mein $H - k_h + 1$ rows aur $W - k_w + 1$ columns hote hain. Machine learning mein isi step ko "convolution" kehte hain. Maths ki kitaabein pehle kernel ko 180 degree ghumati hain, yaani uska aakhri number pehla ban jaata hai. Office jaanna chahta hai ki isse kitna farq padta hai.

**`slide_and_turn(image, kernel)` likho.** Dono 2-D integer arrays hain, pehle rows. Ek hi shape ke do arrays return karo:

- `out`: wo table $Y$ jo kernel ko jaisa hai waisa rakhkar bani;
- `gap`: `out` minus wo table jo kernel ko 180 degree ghumakar bani.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
