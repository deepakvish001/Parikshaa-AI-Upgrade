## Samasya

**Kam se kam token khareedo taaki 1 se target tak har amount chuka sako.**

```text
Input    Output
3 20     2
1 5 10
```

Token 1 se sirf 1 banta hai. Amount 2 nahi banta, to 2 khareedo, ab 1 se 3. Phir 4 khareedo, 1 se 7. Ab 5 fit hota hai aur 12 deta hai, aur 10 se 22.

## Samasya samjho

- Tokens pehle se sorted hain.
- Ek keemat me har token zyada se zyada ek baar lagta hai, par har keemat nayi shuru hoti hai.
- Jawab me sirf naye token ginte hain.

> **Note:** Naya token tab sabse kaam ka hai jab wo bina chhed chhode jitna bada ho sake, aur wo theek pehla na banne wala amount hai.

## Hal tak pahuncho

### Example 1: ek bada token jise rukna padta hai

Tokens 1, 3, 12 aur target 25 lo. Token 1 se 1. Token 3, 2 se bada hai, to 2 khareedo, ab 3 tak. Token 3 se 6. Token 12, 7 se bada hai, to 7 khareedo, ab 13. Token 12 se 25. Do token khareede.

**Kyun ye example?** Bada token tab tak bekaar hai jab tak chhote amount cover na hon, aur baad me bahut madad karta hai.

### Brute force

Pehle 0 token, phir 1, phir 2 khareed kar values ka har chunaav aazmao. Ye sirf 20 jaise chhote target par chalta hai.

### Optimal

Maan lo 1 se `r` tak har amount banta hai. Naya token `v`, `v + 1` se `v + r` bhi banata hai, to `v ≤ r + 1` par koi chhed nahi, aur range `r + v` ho jaati hai. Agla token bada ho to `r + 1` ke liye naya token chahiye, aur sabse bada safe `r + 1` hai. Har khareed `r` ko kam se kam dugna karti hai, to aisi khareed lagbhag 50 hi hoti hain.

## Code likho

Input padho, `fewestCoins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-festival-coins-every-a-run]]

Time complexity O(m + log amount) hai aur extra space O(1) hai.

Aam galti: `r` ko 32 bit me rakhna, ya purane token khatam hote hi ruk jaana.

**Bina chhed wali ek range badhao, aur pehli na banne wali value khareedo.**
