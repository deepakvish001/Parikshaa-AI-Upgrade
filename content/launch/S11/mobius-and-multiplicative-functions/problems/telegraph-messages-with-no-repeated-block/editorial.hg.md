## Samasya

**Duration theek T wale un messages ko gino jo kisi chhote message ka repeat nahi hain.**

```text
Input   Output
2 5     7
1 2
```

5 seconds ke 8 messages 1 aur 2 second wali keys se bante hain. Sirf `11111` ek repeat hua block hai, to 7 bachte hain.

## Samasya samjho

- Barabar length hone par bhi keys alag signal hain.
- r baar repeat wale echo ka duration block ka r guna hai, to r, T ko divide karta hai.
- Theek T ka kuch na bane to jawab 0 hai.

> **Note:** T 10^12 tak hai, to saare durations ki table nahi ban sakti.

## Hal tak pahuncho

### Example 1: do alag primes wala duration

1 second ki do keys lo aur T = 6. Saare messages 64 hain. Do hisson wale echo 8 hain, teen hisson wale 4, aur `aaaaaa` aur `bbbbbb` ye 2 messages do baar ghat gaye. To jawab 64 - 8 - 4 + 2 = 54 hai.

**Kyun ye example?** 6 me do primes hain, isliye wapas jodne wala step dikhta hai.

### Brute force

Duration T ka har message banao aur har block length check karo. Messages exponential badhte hain, T = 30 ke aaspaas hi atak jaata hai.

### Optimal

F(t) duration t ke saare messages ginta hai; F(t) = F(t - len_i) ka sum, to 10 by 10 matrix ki power se milta hai. Har message ek hi sabse chhote block ka r baar repeat hai, to F(T) saare P(T/r) ka sum hai. Möbius inversion se P(T) = mu(d) F(T/d) ka sum. Sirf alag primes se bane divisors kaam ke hain, zyada se zyada 2048.

## Code likho

Input padho, `freshMessages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-messages-with-no-rep-run]]

Time complexity O(√T + 40 · 10^3 + D · 40 · 10^2), D ≤ 2048 hai aur extra space O(40 · 10^2) hai.

Aam galti: Sirf prime repeat counts ghatana, ya squared prime wale divisors ko bhi sign dena.

**Block ka repeat length ke divisors ban jaata hai, aur Möbius use ulta kar deta hai.**
