## Samasya

**Har N ke liye prime p aur k ≥ 1 nikalo jisse p^k = N ho, ya batao ki aisa koi nahi.**

```text
Input   Output
5       2 3
8       7 2
49      -1 -1
36      13 1
13      -1 -1
1
```

8, 2 ki teesri power hai aur 49, 7 ka square. 36, 6 ka square hai, aur 6 prime nahi. 13 khud prime hai. 1 kisi bhi k ≥ 1 wali power nahi hai.

## Samasya samjho

- `N` tiles ki ginti hai, `p` har level ka factor aur `k` levels ki ginti.
- Prime ginti wali tiles ka mosaic theek ek level ka hota hai.
- Jis number ke do alag prime factors hain uska koi jawab nahi.

> **Note:** N, 10^18 ke paas ka prime ho sakta hai, isliye square root tak chalne wala tareeka 1000 numbers ke liye bahut slow hai.

## Hal tak pahuncho

### Example 1: ek chhathi power

N = 729 lo. k = 59 se 7 tak koi exact root nahi. k = 6 par root 3 hai aur 3^6 = 729. 3 prime hai, to jawab 3 aur 6. Agar k = 2 pehle try karte to 27 milta, jo prime nahi, aur galat "nahi" aata.

**Kyun ye example?** 729 ek saath 27^2, 9^3 aur 3^6 hai. Sirf sabse bada exponent prime tak le jaata hai.

### Brute force

2, 3, 4 aise try karke sabse chhota divisor dhoondo, phir use divide karte raho aur dekho ki 1 bacha ya nahi. Bade prime ke liye ye har number par karib 10^9 steps hai.

### Optimal

2^60, 10^18 se bada hai, isliye k zyada se zyada 59 hai. Agar N = p^m hai to exact root wala sabse bada k, m hi hai, aur wo root p hai. Isliye k = 59 se 1 tak jao. Floating point root ko pehla andaza maano aur integer steps se theek karo. Pehli exact power par pehle baarah primes ko base lekar Miller-Rabin chalao, jo 64-bit numbers par hamesha sahi hai.

## Code likho

Input padho, `mosaicLevel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mosaic-growth-level-and-factor-run]]

Time complexity O(t · log^3 N) hai aur extra space O(1) hai.

Aam galti: floating point root par bharosa karna, ya Fermat test par, jise composite number bhi pass kar sakta hai.

**Exponents bahut kam hain, aur har exponent ka sirf ek candidate base hota hai.**
