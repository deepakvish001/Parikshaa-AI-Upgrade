## Samasya

**Probability nikalo ki L..R ka random roll number a aur b me se theek ek se divide ho.**

```text
Input      Output
1 12 2 3   1 2
```

1 se 12 tak water duty 2, 4, 6, 8, 10, 12 ki hai aur gate duty 3, 6, 9, 12 ki. Roll 6 aur 12 dono lists me hain, to 2, 3, 4, 8, 9, 10 bachte hain: 12 me se 6, yaani 1/2.

## Samasya samjho

- Block ke saare roll numbers equally likely hain, to achhe gino aur `R - L + 1` se divide karo.
- "Theek ek" matlab water ya gate, par dono nahi.
- Range ka 1 se shuru hona zaroori nahi.

> **Note:** 1 se m tak a ke multiples ki ginti m divided by a hai, remainder chhod kar.

## Hal tak pahuncho

### Example 1: rolls 5 se 20

a = 4 aur b = 6 lo. 5..20 me water duty 8, 12, 16, 20 ki aur gate duty 6, 12, 18 ki hai. Roll 12 ke paas dono hain. To 16 me se 3 + 2 = 5 students ke paas theek ek hai.

**Kyun ye example?** 4 aur 6 ka lcm 12 hai, 24 nahi, to ye case product lagane wali galti pakadta hai.

### Brute force

Har roll number try karo. Block me 10^12 rolls ho sakte hain, bahut slow.

### Optimal

m tak water me m/a students aur gate me m/b aate hain. Dono duty wala lcm L2 = a / gcd(a, b) · b se divide hota hai, aur aise m/L2 hain. Wo dono gintiyon me hai par kisi me chahiye nahi, to do baar ghatao: f(m) = m/a + m/b − 2·(m/L2). Range L..R ke liye f(R) − f(L − 1). R − L + 1 se divide karke gcd se chhota karo. L2 10^12 tak jaata hai, to 64 bit lo.

## Code likho

Input padho, `oneDuty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-exactly-one-hostel-duty-run]]

Time complexity O(log min(a, b)) hai aur extra space O(1) hai.

Aam galti: overlap ek hi baar ghatana, jisse "theek ek" ki jagah "kam se kam ek" gin liya jaata hai.

**"Or" me overlap ek baar hatta hai; "theek ek" me do baar.**
