## Samasya

**Har puche gaye minute ke liye lead karne wala crane nikalo.**

```text
Input        Output
3 5          2 1 3 -1 1
3 1 2
4 8 9 11 1
```

Round 1 6 minute ka, round 2 3 minute ka aur round 3 1 minute ka hai.

## Samasya samjho

- Turn utni der chalti hai jitni abhi strength hai.
- Line ka kram bana rehta hai, to sab rounds me chalta hai.
- Turns arabon me ho sakti hain.

> **Note:** Round `r` me crane `i` `s[i] - r + 1` minute lead karta hai agar `s[i] ≥ r`, warna bilkul nahi.

## Hal tak pahuncho

### Example 1: do cranes

Strengths 2 aur 3. Round 1 me 2 phir 3 minute, round 2 me 1 aur 2, round 3 me 0 aur 1. Minute 7 round 2 me hai, jo minute 5 ke baad shuru hota hai. Uska doosra minute crane 2 ka hai.

**Kyun ye example?** Isse do searches dikhte hain: pehle round, phir line me jagah.

### Brute force

Har turn simulate karo. 200000 strength ke 40000 cranes me 8·10^9 turns hain.

### Optimal

Pehle r rounds me s ≤ r wale crane ke saare s(s+1)/2 minute aate hain, aur zyada strong wale ke r·s - r(r-1)/2. Sorted strengths aur prefix sums se ye total ek binary search me milta hai, to t ka round do nested searches me. Ab sawaalon ko round ke kram me lo. Line positions par Fenwick tree bache cranes ki ginti aur strength ka jod rakhta hai, jisse round r me kisi prefix ke minute milte hain. Jab r strength se aage nikle to crane hatao, aur tree me us pehle prefix tak utro jo bache minute tak pahunche.

## Code likho

Input padho, `leaders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tired-leaders-of-crane-flight-run]]

Time complexity O((n + q) log n + q log S), S is the largest strength hai aur extra space O(n + q) hai.

Aam galti: bhool jaana ki turn me uska aakhri minute bhi shamil hai.

**Pehle round dhoondo, phir position.**
