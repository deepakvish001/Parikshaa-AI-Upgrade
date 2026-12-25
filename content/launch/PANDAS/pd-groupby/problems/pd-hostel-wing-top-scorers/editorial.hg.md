## Samasya

**Har wing ke best `k` residents kaise chunein, tie roll number se tay ho?**

```text
Input    Output
1        a 7 10
5 2      a 3 5
b 9 40   b 4 40
a 7 10   b 9 40
b 4 40
b 2 30
a 3 5
```

Wing a mein do residents aur do prizes hain, to dono jeette hain, 10 points wala pehle. Wing b mein 40, 40 aur 30 points hain. 40 wale dono roll se lagte hain, 4 pehle 9 se, aur dono prize le jaate hain.

## Samasya samjho

- Limit `k` har wing ke liye hai, poori sheet ke liye nahi.
- Tie rule se winner pakka tay hota hai, to sheet ke order ka koi asar nahi hona chahiye.

> **Note:** wing `k` se chhoti ho sakti hai.

## Hal tak pahuncho

### Example 1: aakhri prize par tie

`k = 2` lo aur rows `(a, roll 8, 9)`, `(a, roll 6, 5)`, `(a, roll 5, 5)`. Points neeche aur roll upar sort karne par rolls 8, 5, 6 bante hain. Pehle do 8 aur 5 hain. Roll 6 ke points roll 5 jitne hain, phir bhi wo haarta hai.

**Kyun ye example?** tie ka haarne wala sheet mein jeetne wale se pehle hai, to sheet ka order rakhne se galat insaan aata.

### Brute force

Har wing ki rows jama karo, `(-points, roll)` se sort karo aur `k` ke baad kaato. Har wing ke liye poori sheet padhne par, jab har resident ki apni wing ho, karib `n * n` kharcha hota hai.

### Optimal

Poori sheet ki ordering ek hi baar karo: `sort_values(["wing", "points", "roll"], ascending=[True, False, True])`. Ab ek wing ki rows saath aur merit ke order mein hain. `groupby("wing").head(k)` har wing ki pehli `k` rows rakhta hai, order badle bina, aur chhoti wing apni saari rows deti hai. Result seedha print order mein hai.

## Code likho

Input padho, `wing_winners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf points se sort karna aur tie ko sheet ke order par chhod dena, to bada roll number prize le sakta hai.

**Har group ka top k matlab ek poora sort aur phir har group ka head.**
