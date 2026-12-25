## Samasya

**Baari wala gap D ho, aisi shifts gino aur sabse lambi batao.**

```text
Input       Output
5 6         2 4
5 2 4 1 3
```

Signs + - + - + se chalte totals 5, 3, 7, 6, 9 hain. Order 4 wala match pehle order se shuru hota hai, aur order 5 wala teesre se.

## Samasya samjho

- Meena hamesha shift ka pehla order leti hai, to har shift me signs dobara shuru hote hain.
- `D` signed hai: `-D` wala gap match nahi.
- Shifts ki ginti aur sabse lambi length dono print hote hain.

> **Note:** Signed values ka saada prefix sum sirf odd jagah se shuru shifts par chalta hai.

## Hal tak pahuncho

### Example 1: ulta start

Orders 1, 6, 2 aur D = 4. Fixed signs +1, -6, +2 dete hain. Shift 6 2 ka fixed sum -4 hai, par shift ke andar signs +6, -2 hain, to gap 4 hai.

**Kyun ye example?** Isse dikhta hai ki even start poore sum ko ulta kar deta hai.

### Brute force

Har start se aage badhao. 100000 orders par ye karib 5 billion steps hain.

### Optimal

`P[r]` poori list par + - + - signs ka sum maano. `s` orders ke baad wali shift ka gap `s` even ho to `P[r] - P[s]`, `s` odd ho to `P[s] - P[r]`. Isliye even `s` me `P[r] - D` aur odd `s` me `P[r] + D` dhoondo. Har sum ki ginti aur pehli jagah rakho. 64-bit use karo.

## Code likho

Input padho, `fairShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dosa-counter-turn-by-turn-gap-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek hi map rakhna aur sirf `P[r] - D` dhoondna.

**Jab sign start par depend kare, to har kism ke start ka alag map rakho.**
