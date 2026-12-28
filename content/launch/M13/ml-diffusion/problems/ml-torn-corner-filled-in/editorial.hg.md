## Samasya

**Noise wali picture ko din 0 tak neeche laao, known pixels ko sahi din par rakho, aur timetable ke hisaab se raaste ke tukde dohrao.**

```text
Input         Output
1             3
2 1 2 1 2 5   1.000000 3.970833
0.36 0.4375
1 9
1 0
0 0
0.5 0
0 0
1 3
0 0
0 0
0 0
1 0
```

Din 2, 1, 2, 1, 0 hain; known pixel photo ki apni value hai aur phata hua 3.970833 par khatam hota hai.

## Samasya samjho

- Har move noise ka ek block leta hai, upar wale moves bhi.
- Model poori picture dekhta hai; uska sirf phata hua hissa rakha jaata hai.
- Upar wala move known pixels ko bhi badalta hai.

> **Note:** Ek hi baar chalne par known hissa bhare hue hisse ko dekhe bina badalta hai. Upar jaakar phir neeche aane se model ko dono mein mel bithane ka mauka milta hai.

## Hal tak pahuncho

### Example 1: do din upar

Betas 0.2 aur 0.5. Ek din baad x 0.8 ke root se guna hota hai aur noise ka variance 0.2 hai. Doosre din ke baad factor 0.4 ka root aur variance 0.2 * 0.5 + 0.5 = 0.6 hai. Yaani k = 0.4 aur noise ka variance 1 - k hai.

**Kyun ye example?** Variance 0.6 na to betas ka sum 0.7 hai, na aakhri beta.

### Brute force

Har pixel ko seedhe loops se chalao aur upar wale move ke din ek ek karke jodo.

### Optimal

Shares ek baar running product se banao, din 0 ke liye aage 1 rakho. Neeche wala move photo ko din t - 1 ke share ke saath leta hai. Upar wale move ko k = m + J ka share divided by m ka share chahiye. Har din ke upar wale moves gino; check neeche wale move ke theek baad hai, isliye ek upar wala move doosra shuru nahi karta.

## Code likho

Input padho, `fill_corner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(M B D^2) hai aur extra space O(M B D) hai.

Aam galti: Upar jaate waqt din m + J ka share hi le lena. Wo sirf saaf picture ke liye sahi hai, aur isme din m ka noise pehle se hai.

**Picture ke saare pixels hamesha ek hi din ke hone chahiye.**
