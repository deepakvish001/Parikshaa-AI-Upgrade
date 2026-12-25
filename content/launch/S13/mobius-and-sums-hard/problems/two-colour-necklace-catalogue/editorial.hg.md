## Samasya

**1 se a red aur 1 se b blue beads wale necklaces gino, jahan ghumaye hue copies same hain.**

```text
Input   Output
3 4     24
```

2 red aur 4 blue beads par 3 necklaces hain: red beads 1, 2 ya 3 jagah door hain. 3 red aur 4 blue par C(7, 3) / 7 = 5. Saare pairs milkar 24 dete hain.

## Samasya samjho

- Ghumane se wahi necklace milta hai, palatne se nahi.
- Har colour ki kam se kam ek bead hoti hai.
- Divide karna matlab inverse se multiply karna, kyunki modulus prime hai.

> **Note:** Turns ka average r aur s ke common divisors g par `1/(r+s) · Σ φ(g) · C((r+s)/g, r/g)` deta hai.

## Hal tak pahuncho

### Example 1: do red aur do blue

r = 2 aur s = 2 lo. Divisor 1 se C(4, 2) = 6. Divisor 2 se φ(2) · C(2, 1) = 2. Average 8 / 4 = 2 necklaces: red-red-blue-blue aur red-blue-red-blue.

**Kyun ye example?** Ye sabse chhota case hai jahan 1 se bada divisor ginti badalta hai.

### Brute force

Is formula ke saath bhi saare pairs par chalna 2.5 · 10^11 steps hai.

### Optimal

g ko bahar lo: r = g·x aur s = g·y, jahan x ≤ a / g aur y ≤ b / g. Ek term `φ(g)/g · C(x+y, x)/(x+y)` hai. `C(x+y, x)/(x+y)` ko `C(x+y-1, y)/x` likho. Fixed x par y = 0 se iska sum ek hi binomial `C(x + b/g, x)/x` hai. y = 0 wali term `1/x` ghata do. (g, x) ke pairs karib a · ln a hain.

## Code likho

Input padho, `countNecklaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-colour-necklace-catalogue-run]]

Time complexity O(a + b + a · log min(a, b)) hai aur extra space O(a + b) hai.

Aam galti: y = 0 wali term rakh lena, jo bina blue bead wale necklaces ginti hai.

**Pehle sums ka order badlo; phir wo sum dhoondo jo ek term me band ho jaata hai.**
