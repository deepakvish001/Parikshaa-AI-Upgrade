## Samasya

**Kuch tokriyan chuno taaki total sabse bada ho aur `k` se divide ho.**

```text
Input     Output
4 5       20
4 7 3 9
```

Chaaron tokriyon me 23 puriyan hain aur 5 tables ke saath 23 ka remainder 3 hai. 3 wali tokri chhodne par 20 milta hai, aur 5 ka isse bada multiple kisi choice se nahi banta.

## Samasya samjho

- `a[i]` tokri `i` ki puriyon ki ginti hai, aur `k` tables ki ginti.
- Tokri ya to poori li jaati hai ya bilkul nahi.
- Kuch na lena total 0 hai, to jawab hamesha hota hai.

> **Note:** Total 10^14 tak ja sakta hai, isliye C aur C++ me `long long` aur Java me `long` lo.

## Hal tak pahuncho

### Example 1: do tokriyan hatani pad sakti hain

`k = 4` aur tokriyan 8, 5, 5, 3 lo. Total 21 hai, remainder 1. Remainder 1 wali akeli tokri sirf 5 hai, use hatane par 16 milta hai. 3 aur 5 hatane par 13 milta hai, jo 4 ka multiple nahi. To jawab 16 hai.

**Kyun ye example?** Isse dikhta hai ki remainder dekh kar hatane me kai cases hote hain, jabki remainders ki table sab sambhal leti hai.

### Brute force

Har tokri li ya chhodi jaati hai, to saari choices try karke total jaancho. `n` 100000 tak ho to choices 2 ki power 100000 hain, bahut zyada.

### Optimal

Kisi total me aage kya jud sakta hai, ye sirf uska remainder tay karta hai. Isliye har remainder ka sabse bada total rakho. Shuru me remainder 0 par 0, baaki par "kuch nahi". Har tokri ke liye table ki copy lo, tokri ko har purane total me jodo, aur naye remainder par bada value rakho. Jawab remainder 0 wala value hai. Kaam `n * k` hai, sirf 5000000 steps.

## Code likho

Input padho, `bestSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-largest-sum-divisible-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: jis table ko padh rahe ho usi ko badalna, jisse ek tokri do baar gin li jaati hai.

**Jab sirf divisibility matter kare, to remainder hi poora state hai.**
