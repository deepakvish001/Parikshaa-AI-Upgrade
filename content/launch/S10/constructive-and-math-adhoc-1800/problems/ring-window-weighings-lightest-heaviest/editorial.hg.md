## Samasya

**`k` padosiyon ke saare sums se crate ke wazan banao, sabse bhaari crate jitna ho sake halka.**

```text
Input         Output
6 2           4
4 5 5 6 7 5   2 2 3 2 4 3
```

`6 2` aur totals 4 5 5 6 7 5 par wazan 2 2 3 2 4 3 har total dete hain, aur 4 ko ghataya nahi ja sakta.

## Samasya samjho

- Group `i` ghere me ghoomta hai.
- Wazan poore numbers hain, kabhi negative nahi.
- Kai alag rings ke totals same ho sakte hain.

> **Note:** Agar `k = n` hai to saare totals barabar hain aur us total ka koi bhi batwara chalta hai.

## Hal tak pahuncho

### Example 1: chaar crate, jode me

k = 2 aur totals 5 7 5 3 lo. Padosi farq se a2 - a0 = 2 aur a3 - a1 = -2. To a2 = a0 + 2 aur a1 = a3 + 2, do cycles. Group 0 kehta hai a0 + a1 = 5, to a0 + a3 = 3. a0 = 1, a3 = 2 se 1, 4, 3, 2 milta hai; a0 = 2, a3 = 1 se 2, 3, 4, 1. Dono me sabse bhaari 4 hai.

**Kyun ye example?** Isse do cycles aur unke shifts ko baandhne wali ek equation dikhti hai.

### Brute force

Har chhat ke neeche saari wazan lists dhoondo. Ye exponential hai aur sirf thode crates par chalta hai.

### Optimal

Padosi groups me do crate chhodkar sab same hain, to `a[i+k] = a[i] + b[i+1] - b[i]`. `k` ke step chalne se `g = gcd(n, k)` cycles milti hain; cycle bina badlav ke apne start par lautni chahiye. Har cycle ke crate `start` ko ek anjaan shift do. Cycle non-negative rahe iske liye wo kam se kam `low` ho. Group 0 me har cycle `k/g` baar aati hai, isse shifts ka jod pakka hota hai. Chhat `T` shift ko `T - high` tak jaane deti hai, to `T` sabse bade `low + high` aur (zaroori jod plus saare `high`) ke upar round kiye average me se bada hai.

## Code likho

Input padho, `rebuildRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-window-weighings-lightest-run]]

Time complexity O(n + log n) hai aur extra space O(n) hai.

Aam galti: bhoolna ki ek group me har cycle `k/g` baar aati hai.

**Windows ke farq cycles dete hain; window khud total pakka karti hai.**
