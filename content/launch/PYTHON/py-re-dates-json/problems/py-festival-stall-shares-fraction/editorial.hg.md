## Samasya

**Hisse exact kaise jodte ho aur sabse chhota chanda kaise nikalte ho jo poore rupayon mein bante?**

```text
Input     Output
1         5/8 3/8 8 1
1/4 3/8
```

Ek chauthai aur teen aathve milkar paanch aathve hain, teen aathve bachte hain, aur 8 rupaye 2 aur 3 mein bante hain.

## Samasya samjho

- Denominator dekhne se pehle har hissa reduce karo.
- Chauthi value rupaye amounts ka gcd hai.

> **Note:** Poore Fraction ka `print` `1` dikhata hai, `1/1` nahi, isliye numerator aur denominator print karo.

## Hal tak pahuncho

### Example 1: do bina reduce hisse

2/6 aur 4/8 lo. Ye 1/3 aur 1/2 banate hain. Jod 5/6 hai aur 1/6 bacha. 3 aur 2 ka LCM 6 hai, to stalls ko 2 aur 3 rupaye milte hain, aur sabse bada note 1 hai.

**Kyun ye example?** likhe hue denominators 6 aur 8 se tum galti se 24 rupaye maangoge.

### Brute force

Apne gcd se jodo, phir abhi wale amount ke multiples try karo jab tak agla denominator divide na kare. Sahi hai par bade primes par bahut steps.

### Optimal

Har string ka `Fraction` banao; wo khud reduce hota hai aur exact judta hai. Denominators ko `smallest * d // gcd(smallest, d)` se LCM mein jodo. Har hisse ko usse multiply karke rupaye nikalo aur 0 se shuru karke `gcd` lo, jo saare zero bhi sambhal leta hai.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n * log) hai aur extra space O(n) hai.

Aam galti: saare denominators ko multiply kar dena, jisse common multiple milta hai par sabse chhota nahi.

**LCM denominators jodta hai, gcd sabse bada common tukda dhoondta hai.**
