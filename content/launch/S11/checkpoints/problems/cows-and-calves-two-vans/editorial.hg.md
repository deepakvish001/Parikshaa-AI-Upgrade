## Samasya

**Halke janwaron ko ek van me bhejne ke tareeke gino jinme koi jodi na toote, aur sabse barabar wala tareeka dhoondo.**

```text
Input            Output
5 1              2 1
50 20 30 20 90
1 3
```

Sort karne par wazan 20, 20, 30, 50, 90 hain. Jodi 30 aur 50 ki hai, to unke beech cut nahi lag sakta. Dono 20 ke beech bhi cut nahi lag sakta. Bachta hai 2 janwaron ke baad wala cut aur 4 ke baad wala cut.

## Samasya samjho

- Limit bas ye tay karti hai ki sorted line kahan kategi, isliye zyada se zyada `n - 1` tareeke hain.
- Barabar wazan wale janwar hamesha saath safar karte hain.
- Jodi tab tootti hai jab cut uske do wazanon ke beech gire.

> **Note:** Wazan 10^9 tak ho sakte hain, isliye har possible limit ke bajaye sorted line ki positions par kaam karo.

## Hal tak pahuncho

### Example 1: door tak pahunchne wali ek jodi

Wazan 1, 2, 3, 4, 5 lo aur jodiyan (1, 4) aur (2, 3). Pehle janwar ke baad running maximum 4 hai aur agla wazan 2, to cut nahi. Do aur teen janwaron ke baad bhi yahi. Chaar ke baad maximum ab bhi 4 hai aur agla wazan 5 hai, to yahi ek good tareeka hai.

**Kyun ye example?** Ek door wali jodi kai cuts rok deti hai, jabki doosri jodi chhoti hai.

### Brute force

Har wazan ko limit banakar har jodi check karo. 10^5 alag wazan aur 10^5 jodiyon par ye 10^10 checks hain.

### Optimal

Har janwar ko ek reach do: uske aur uske partners me sabse bada wazan. Janwaron ko wazan se sort karo aur pehle hisse ka maximum reach rakho. Is hisse ke baad ka cut tabhi good hai jab agla janwar us maximum se bhaari ho. Ye ek hi test dono niyam sambhaal leta hai, kyunki barabar wazanon ke beech ka cut bhi mana ho jaata hai.

## Code likho

Input padho, `splitWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cows-and-calves-two-vans-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: Test me `>=` likhna. Tab ek hi wazan ke do janwar alag van me ja sakte hain.

**Jodiyon ko cut ki ek taraf rakhne ke liye ye saath le chalo ki baayan hissa abhi kahan tak pahunchta hai.**
