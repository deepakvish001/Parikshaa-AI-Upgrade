## Samasya

**Weights ke har offer ke liye uski cost do, aur wo sabse achha neeche ka bound jo uske bache hue ka koi multiple saabit kar sakta hai.**

```text
Input     Output
1         3.000000000 2.500000000 0.500000000
2 2 3 1   2.750000000 2.750000000 0.000000000
2 0       15.000000000 1.388888889 13.611111111
0 1
4 2
1 0
1.5 0
5 0
```

Offer 2 ki cost aur bound ek hi hain, 2.75. Duniya ke koi weights 2.75 se kam cost nahi de sakte, isliye ye offer sabse achha hai.

## Samasya samjho

- Limit `n · lam` hai, aur wo product ke size ki baat hai, sign kuch bhi ho.
- Bound sabse achhi cost se neeche ho sakta hai: bada gap ye saabit nahi karta ki weights kharab hain.
- Kuch na bache to ek hi multiple 0 hai, aur uska bound 0 hai.

> **Note:** Baat sach kyun hai: `C(w') - B(u)` barabar hai `‖y - Xw' - u‖² / (2n)` plus `lam·|w'_j| - w'_j (x_j · u) / n` ka sum. Pehla hissa square hai, aur `u` allowed ho to sum ka har term kam se kam 0 hai.

## Hal tak pahuncho

### Example 1: ek row

X = 1, y = 3, price 1, w = 1. Bacha hua 2 hai aur cost 2 + 1 = 3. Product 2 hai aur limit 1, isliye c zyada se zyada 0.5 hai. Choti 6 / 4 = 1.5 par hai, isliye c = 0.5 aur u = 1. Bound 3 - 0.5 = 2.5 hai. Sabse achha weight 2 hai, cost 0.5 + 2 = 2.5.

**Kyun ye example?** Isme bound theek sabse achhi cost hai, jabki offer sabse achha nahi hai.

### Brute force

Har wo multiple aazmao jahan koi column apni limit chhoota hai aur use saare columns se jaancho. 500 columns par ye har offer ke liye 500 checks wali 1,000 koshishen hain.

### Optimal

`B(c·r)` ka formula `(c · (r·y) - c² · (r·r) / 2) / n` hai: ek parabola jiski choti `(r·y) / (r·r)` par hai. Size mein `n·lam / max|x_j · r|` tak ke saare `c` allowed hain. Neeche khulne wala parabola apni choti ke sabse paas wale allowed point par sabse achha hota hai, isliye choti ko interval mein clip karo. Do matrix products saare offers ka kaam kar dete hain.

## Code likho

Input padho, `certify` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · d) hai aur extra space O(m (n + d)) hai.

Aam galti: Bache hue ko sirf chhota karna, `c` zyada se zyada 1 rakhkar. Bahut bade weights ke liye sabse achha `c` negative hai, aur chhote bache hue ke liye 1 se upar ho sakta hai.

**Sabse achhe jawab se doori jaanne ke liye us jawab ko jaanna zaroori nahi.**
