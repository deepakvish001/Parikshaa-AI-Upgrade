## Samasya

**Har branch ke har khule din ke liye pichhle 7 calendar dinon ke late returns gino, aur unme sabse busy din dhoondho.**

## Samasya samjho

7 din ka figure gir bhi sakna chahiye. Jo kabhi nahi girta woh galat naam wala running total hai.

Window kehti hai `PARTITION BY br_cd ORDER BY day_on` aur yeh nahi batati ki kahan se shuru karna hai. Tab SQL ka rule hai: branch ki pehli row se current row tak. January ke pehle hafte mein wahi pichhle 7 din **hain**, isliye report test mein pass ho gayi.

> **Note:** Sum ya maximum ki window mein `ORDER BY` likho to frame bhi likho. Shuru se sab kuch chahiye to wahi likh do; agla padhne wala jaan jaayega ki tumne yahi chaha tha.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein CIVIL ke lagataar 8 khule din hain. Aakhri din 2 November ko sum se **aur** maximum se bhi nikalna chahiye.

Raaste mein 3 traps hain:

1. `ROWS 6 PRECEDING` ka matlab 7 rows hai. Sunday band ho to woh 8 din hain. `RANGE` value dekhta hai: `julianday(day_on)` se order karo, jo number hai, aur 6 ka matlab 6 din.
2. Window ko period se pehle ke din dikhne chahiye. Period pehle kaat doge to 1 November ke peeche kuch nahi hoga. Pehle window, period baad mein.
3. Jis din sab books time par aayi use bhi apni row chahiye, 0 ke saath. Isliye late books `CASE` mein gini jaati hain, `WHERE` mein chuni nahi jaati.

## Code likho

Pehla tab dono columns ke liye 1 named window leta hai. Doosra har din ko uske 7 dinon se jodta hai.

[[code-tabs]]

## Jaancho aur seekho

2 hafte band rahi branch, aur period ka pehla din test karo. Aur aisi har report ke liye 1 jaldi wali jaanch: kya figure kabhi neeche jaata hai?

**Time complexity:** window ke saath `N` returns ke liye `O(N log N)`.

**Thomas ko batao ki figure kis hafte se galat tha:** doosre se. Clerk ko poore saal ek purane total ne bheja.
