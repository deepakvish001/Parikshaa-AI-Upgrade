## Samasya

**Har market island ke liye wo first moves gino jinke baad saamne wale ko haari hui position mile.**

```text
Input     Output
4         1 2 2 1
1 1 2
2 6 4 4
```

Market 1 ho to islands 2 aur 3 ek bridge door hain, 6 aur 4 crates, XOR 2. Sirf island 2 ke 2 crates le jaana use zero karta hai, to pehla number 1 hai.

## Samasya samjho

- Move crates ko market ke ek bridge paas le jaata hai.
- Market ke apne crates se kabhi farak nahi padta.
- Move ka matlab island aur crates ki ginti, dono.

> **Note:** Crates bahut ho sakte hain, par ek island se zyada se zyada ek hi ginti kaam karti hai.

## Hal tak pahuncho

### Example 1: teen islands ki line

Market island 1 par, island 1 par 0, island 2 par 3 aur island 3 par 5 crates. Island 2 odd doori par hai. XOR 3 hai. Meena saare 3 crates market le ja sakti hai. Wo island 3 se 2 par bhi le ja sakti hai, par tab odd dher badhega, 0 nahi hoga.

**Kyun ye example?** Isme dono tarah ke moves dikhte hain aur ye ki sirf odd dher kyu ginte hain.

### Brute force

Har market ke liye poora game tree search karo. Ye sirf kuch hi crates par chalta hai.

### Optimal

Maan lo odd doori wale dheron ka XOR zero hai. Saamne wala even island se crates laaye to tum wahi crates ek kadam aur aage le jao, XOR zero hi rahega. Wo odd island se le jaaye to XOR non-zero hota hai, aur Nim ki tarah tum theek kar sakte ho. To winning move wahi hai jo XOR zero kare. Odd island v se ye ek baar ho sakta hai, jab `a_v ^ X < a_v` ho. Even island v se, jiska agla island p hai, p ka dher `a_p` se `a_p ^ X` tak badhna chahiye, to `0 < (a_p ^ X) - a_p ≤ a_v`. Islands ko parity se rango, to X ke sirf do values hain. Market 1 ke liye gino. Market ek bridge paar kare to sirf wahi bridge palatta hai, to har ginti zyada se zyada ek se badalti hai.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crates-carried-towards-the-mar-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: X zero hone par zero crates wala move gin lena.

**Pehle haari hui positions pehchano, phir un tak pahunchne wale moves gino.**
