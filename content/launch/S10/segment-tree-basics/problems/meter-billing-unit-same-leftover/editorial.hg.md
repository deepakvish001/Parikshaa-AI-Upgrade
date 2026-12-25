## Samasya

**Readings badalti rehti hain, tab range ki har reading par same remainder dene wala sabse bada divisor nikalo.**

```text
Input        Output
4 3          6
5 17 29 47   2
2 1 4
1 2 19
2 1 3
```

5, 17, 29 aur 47 ko 6 se divide karne par remainder 5 bachta hai. Isse bada koi number ye nahi karta, kyunki 12, 12 aur 18 ka gcd 6 hai.

## Samasya samjho

- Type 1 event ek reading set karta hai. Type 2 event meters `l` se `r` ke baare me poochta hai.
- Remainder koi bhi ho sakta hai, sirf 0 nahi.
- Answer 0 ka matlab hai ki range ki saari readings barabar hain.

> **Note:** Readings ek-ek karke badalti hain, to aisa structure chahiye jo jaldi update ho aur jaldi jawab de.

## Hal tak pahuncho

### Example 1: chaar readings

4, 19, 34, 64 lo. Differences 15, 15 aur 30 hain, unka gcd 15 hai. Har reading ko 15 se divide karne par 4 bachta hai. Aakhri reading 50 ho jaaye to differences 15, 15 aur 16 hain, aur gcd 1 reh jaata hai.

**Kyun ye example?** Ek change bade jawab ko sabse chhota bana deta hai, to purane results rakhe nahi ja sakte.

### Brute force

Har sawaal par har reading minus pehli reading ka gcd lo. Range me 20000 readings tak ho sakti hain aur 20000 sawaal, yaani 40 crore gcd steps.

### Optimal

Do numbers ka `u` se remainder same tabhi hota hai jab `u` unke difference ko divide kare. Range ki saari readings tab milti hain jab `u` andar ke har padosi difference ko divide kare, kyunki baaki har difference inhi ka jod hai. To answer positions `l` se `r - 1` ke differences ka gcd hai. Gcd do halves se merge hota hai, isliye differences ko segment tree me daalo. Meter `i` badalne par sirf uske left aur right ke differences badalte hain.

## Code likho

Input padho, `billingUnits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meter-billing-unit-same-leftov-run]]

Time complexity O((n + q) · log n · log V) hai aur extra space O(n) hai.

Aam galti: readings ka gcd lena. Wo sirf remainder 0 wala `u` dhoondhta hai.

**Same remainder ko differences me badlo, phir gcd tree baaki kaam kar dega.**
