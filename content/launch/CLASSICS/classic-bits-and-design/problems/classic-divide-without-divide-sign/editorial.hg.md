## Samasya

**Do signed integers ka quotient zero ki taraf kaat kar nikalo, bina multiply ya divide kiye.**

```text
Input   Output
2       15
75 5    -7
-29 4
```

75 me 5 pandrah baar aata hai. -29 me 4 poore saat baar aata hai, aur signs alag hain, to jawab -7 hai.

## Samasya samjho

- Har pair alag hai, aur `b` kabhi 0 nahi.
- Zero ki taraf kaatne ka matlab fraction hata dena, negative jawab me bhi.
- Sirf `-2147483648 / -1` 32 bit range se bahar jata hai.

> **Note:** `-2147483648` ka size signed 32 bit integer me nahi aata, isliye sizes 64 bit type me lo.

## Hal tak pahuncho

### Example 1: 47 ko 6 se divide karna

6 ko 3 shift karo to 48, jo bada hai. 2 shift par 24, jo aata hai, to 23 bacha aur jawab me 4 juda. 1 shift par 12, jo aata hai, to 11 bacha aur jawab me 2 juda. 0 shift par 6, jo aata hai, to 5 bacha aur jawab me 1 juda. Quotient 7 hai.

**Kyun ye example?** Ek shift bada hai aur teen fit hote hain, to dono raaste dikhte hain.

### Brute force

Divisor ko tab tak ghatao jab tak bacha hua usse chhota na ho jaye, aur gino. `b = 1` aur bade `a` par ek hi pair me karib do arab steps lagte hain.

### Optimal

Quotient powers of two ka jod hai. Unhe sabse bade se neeche tak aazmao. `divisor << s` ko `left` se milane ke bajay `left >> s` ko divisor se milao, taaki overflow na ho. Aa jaye to ghatao aur bit on karo. Har pair par 32 koshishen. Sign dono input signs se tay karo, aur ant me jawab ko `2147483647` tak seemit karo.

## Code likho

Input padho, `fullShares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-divide-without-divide-run]]

Time complexity O(32) per pair hai aur extra space O(1) hai.

Aam galti: absolute value 32 bits me lena, jisse sabse chhota integer negative hi reh jata hai.

**Binary me long division bas shift, compare aur subtract hai.**
