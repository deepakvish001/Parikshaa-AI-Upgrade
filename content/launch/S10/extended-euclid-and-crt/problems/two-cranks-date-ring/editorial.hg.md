## Samasya

**a·x + b·y = d wale saare poore x aur y me sabse chhota max(|x|, |y|) nikaalo.**

```text
Input    Output
3        2
3 5 16   2
3 7 1    -1
4 6 7
```

Pehle case me x = 2 aur y = 2 dono aage hain. Doosre me ek crank ko peeche ghumana padta hai. Teesre me koi jodi nahi, kyunki 4x + 6y hamesha even hai.

## Samasya samjho

- `x` aur `y` net chakkar hain aur negative ho sakte hain.
- Dono helpers ek saath kaam karte hain, to time dono me bada wala hai, jod nahi.
- Solution tabhi hai jab `gcd(a, b)`, `d` ko divide kare.

> **Note:** Jawab lagbhag 5·10^11 tak ho sakta hai, isliye 64-bit type chahiye.

## Hal tak pahuncho

### Example 1: 4 aur 9 din wale crank

a = 4, b = 9, d = 23 lo. Ek solution x = -1, y = 3 hai, jiski cost 3 hai. Baaki x = -1 + 9k aur y = 3 - 4k hain. k = 1 par x = 8 hai, cost 8, aur k = -1 par cost 10 hai. To 3 minute.

**Kyun ye example?** Best jodi me ek crank peeche jaata hai, to sirf non-negative chakkar dekhne wala ise chhod dega.

### Brute force

0, 1, 2 minute try karo aur dekho ki ek crank ke theek utne chakkar rakhne par doosra fit hota hai ya nahi. Jawab saikdon billion ho sakta hai, to ye kabhi khatam nahi hota.

### Optimal

`a`, `b`, `d` ko gcd se divide karo. `b` ke modulo me `a` ke inverse se `x0` nikaalo, phir `y0 = (d - a·x0) / b`. Saare solutions `x0 + k·b` aur `y0 - k·a` hain. Ab `max(|x|, |y|) = (|x + y| + |x - y|) / 2` hai. `k` ek badhne par `x - y`, `a + b` se badalta hai, jabki `x + y` sirf `|b - a|` se. Isliye jod wahan sabse chhota hai jahan `x - y` zero paar karta hai. Us `k` ka floor aur agla number try karo.

## Code likho

Input padho, `leastMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-cranks-date-ring-run]]

Time complexity O(log(a + b)) per case hai aur extra space O(1) hai.

Aam galti: C++ ya Java me negative number ka division zero ki taraf round hota hai, neeche nahi. Floor division lagao.

**Jab do absolute values jud rahe hon, to zyada tez wala tay karta hai ki minimum kahan hai.**
