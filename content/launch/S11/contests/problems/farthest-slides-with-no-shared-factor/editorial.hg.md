## Samasya

**List ke do coprime numbers ke beech ki sabse badi distance aur uska sabse chhota start nikalo.**

```text
Input     Output
4         2 2
6 5 4 9
```

6, 5, 4, 9 me 5 aur 9 do kadam door aur coprime hain. Teen kadam door koi coprime pair nahi, kyunki 6 aur 9 me 3 common hai.

## Samasya samjho

- Sirf distance aur pair ki pehli position print hoti hai.
- Pair ke liye `i < j` chahiye, to ek slide par `-1`.
- Number `1` har number se coprime hai.

> **Note:** Distance monotone nahi hai: distance 3 par pair ho sakta hai jabki distance 2 par ek bhi nahi.

## Hal tak pahuncho

### Example 1: beech me even numbers wali tray

3, 8, 6, 5 lo. Slide 1 ke liye door wali slides 5, phir 6 hain: 3 aur 5 coprime hain, to best 3 ban jaata hai, start 1. Isse door kuch nahi ho sakta, to baaki slides test bhi nahi hotin.

**Kyun ye example?** Isse dikhta hai ki bada best milne ke baad agli slides ko sirf usse aage dekhna padta hai.

### Brute force

Har slide ke liye door wale end se partner scan karo. Jab lagbhag saare numbers even hon, to ye karib 5 billion gcd calls hain.

### Optimal

Har `d` ke liye rakho ki `i + best + 1` se aage ki positions me `d` ke kitne multiples hain. `x` se coprime numbers ki ginti `x` ke square-free divisors par signed sum hai. Jab tak ye positive hai, `best` badhao aur aage wali position hatao. Har position ek baar judti aur ek baar hatti hai.

## Code likho

Input padho, `farthestPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farthest-slides-with-no-shared-run]]

Time complexity O((n + A) · 2^k), k ≤ 6 distinct primes hai aur extra space O(A · 2^k) hai.

Aam galti: "theek itni door koi pair hai kya" poochh kar distance par binary search lagana.

**Jab sirf behtar answer matter kare, to sikudti window aur ek ginti wala test kaafi hai.**
