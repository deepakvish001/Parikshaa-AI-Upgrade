## Samasya

**Do ya zyada boats ke har group ka sabse uncha minus sabse chhota mast jodo, jinke teeth counts ka gcd 1 hai.**

```text
Input   Output
3       12
2 5
3 9
6 1
```

Teeth 2, 3, 6 me boat 1 aur 3 factor 2 share karti hain, aur boat 2 aur 3 factor 3. Baaki do groups ke gaps 4 aur 8 hain, to jawab 12 hai.

## Samasya samjho

- Gcd ki shart sirf teeth dekhti hai, gap sirf masts.
- Ek boat wale group ka gap hota hi nahi, to wo kuch nahi jodta.
- Jawab modulo 998244353 liya jaata hai.

> **Note:** Group ka gcd d se divisible tabhi hai jab har teeth count d ka multiple ho.

## Hal tak pahuncho

### Example 1: do numbers jo factor share karte hain

Teeth 2, 4, 3 aur masts 1, 6, 4 lo. d = 1 par saare groups ginte hain, gaps 5 + 3 + 2 + 5 = 15. d = 2 par sirf boat 1 aur 2, gap 5. d = 3 par ek hi boat, gap 0. Jawab 15 - 5 = 10 hai.

**Kyun ye example?** Isse dikhta hai ki ek Mobius step theek unhi groups ko hatata hai jo factor share karte hain.

### Brute force

Har subset try karke uska gcd aur gap nikaalo. 50000 boats par subsets bahut zyada hain.

### Optimal

f(d) un groups ke gaps ka sum hai jo sirf d ke multiple teeth wali boats se bante hain. Mast se sorted m boats me place i wali boat `2^i - 1` groups me sabse unchi aur `2^(m-1-i) - 1` me sabse chhoti hai, to f(d) = `h · (2^i - 2^(m-1-i))` ka sum. Jawab `mu(d) · f(d)` ka sum hai. Ek baar sort karo, phir har boat ko uske square-free divisors ki list me daalo, to har list pehle se sorted hai.

## Code likho

Input padho, `mastGapSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:skyline-gaps-of-coprime-fleets-run]]

Time complexity O(n log n + total number of divisors) hai aur extra space O(total number of divisors) hai.

Aam galti: boats ko teeth se sort karna, ya bhoolna ki aakhri remainder se pehle total negative ho sakta hai.

**Dono sharton ko alag karo: Mobius gcd sambhalta hai, contribution max minus min.**
