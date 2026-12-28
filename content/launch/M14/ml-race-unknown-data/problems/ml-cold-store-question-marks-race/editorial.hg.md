## Samasya

**Har naye lot ko kharaab hone ka chance do, itna achha ki mean log loss zyada se zyada 0.38 ho, jabki sheet ka bada hissa gaayab hai.**

```text
Input                      Output
1                          0.100333 0.133046 0.220468 0.172513 0.006377 0.954270 0.352441 0.883946
1 1 20 3 8
? 870.950 162.529 0
0.019 ? ? 1
? ? ? 0
0.053 ? ? 1
-0.004 224.578 277.490 1
? 593.573 196.837 0
0.261 -145.177 485.547 1
? 808.324 ? 0
? 436.670 -157.549 0
-0.018 246.927 329.344 1
? 881.265 57.456 0
-0.412 482.930 ? 1
? 781.347 180.059 0
? 713.785 56.554 0
-0.383 ? 169.026 1
? 194.613 393.415 1
? 356.258 ? 0
-0.113 175.359 ? 1
0.241 ? ? 1
? ? ? 1
? 777.662 ?
? 684.394 ?
? 505.787 ?
? 594.887 ?
? 1327.770 39.053
0.059 ? 288.375
? ? 85.922
0.510 71.456 ?
```

Khaali jagah aur values milkar in aath lots ke liye sahi label ki taraf saaf ishaara karti hain.

## Samasya samjho

- Question mark koi value nahi hai, par wo lot ke baare mein ek baat zaroor hai.
- Kuch columns sanyog se khaali hain, kuch isliye ki clerk ne kuch dekha.
- Ye loss pakke galat jawab ko sambhale hue jawab se kahin zyada saza deta hai.

> **Note:** Question mark wali rows hata do to lagbhag kuch nahi bachta: 8 columns mein 100 mein se mushkil se 5 rows poori hain.

## Hal tak pahuncho

### Example 1: ek column, das lots

Paanch lots kharaab hue aur unmein se chaar par question mark hai. Paanch theek rahe aur ek par hai. Question mark dikhe to kharaab hone ka chance 4 / (4 + 1) = 0.8 hai. Mean bharne ke baad in sab lots par ek hi beech ka number dikhta hai aur ye 0.8 kho jaata hai.

**Kyun ye example?** Column number ke roop mein bekaar ho sakta hai aur phir bhi sheet ka sabse achha ishaara ho sakta hai.

### Brute force

Har column ko akela dekho: har label ke liye wo kitni baar gaayab hai, aur uski values kahan hain? Saboot ko guna karo. Yahan ye achha chalta hai kyunki columns lagbhag apne apne dam par chalte hain.

### Optimal

Dono tarah ka saboot rakho. Har khaali jagah column ke mean se bharo, taaki value wala column wahan chup rahe, aur khaali jagah ke liye 0/1 column jodo. Saare columns scale karo, aur chhote penalty wali logistic regression train karo, taaki hamesha gaayab column ya bhaagta hua weight nuksaan na kare. Uska output ek chance hai, jaisa loss ko chahiye.

## Code likho

Input padho, `spoil_chance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2) hai aur extra space O(n · d) hai.

Aam galti: Aur hoshiyaar tareeke se bharne ki koshish karte rehna. Har bharaai chhupa deti hai ki kaunse cell khaali the, aur jawab ka bada hissa wahin hai.

**Kya bharna hai ye tay karne se pehle pucho ki value gaayab kyun hai.**
