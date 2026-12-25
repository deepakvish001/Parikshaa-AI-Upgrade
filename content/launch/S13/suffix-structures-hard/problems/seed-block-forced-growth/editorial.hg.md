## Samasya

**Har seed ke liye final block ki length nikaalo, aur ye bhi ki kitne blocks ka wahi final block hai.**

```text
Input     Output
7 4       2 3
cabdabe   2 3
3 3       7 22
5 5       7 22
1 1
4 5
```

`cabdabe` me blocks `a`, `b` aur `ab` do baar aate hain aur `ab` par rukte hain. Baaki har block ek baar aata hai aur poora crystal banta hai: 25 alag blocks me se 3 kam, yaani 22.

## Samasya samjho

- Rule tabhi chalta hai jab saari jagah sehmat hon, crystal ke kinaare wali bhi.
- Badhne se koi jagah nahi khoti, to block ki jagahon ki ginti same rehti hai.
- Seed khud bhi gine gaye blocks me hai.

> **Note:** Karib 5 billion blocks ka ek hi final block ho sakta hai, to 64 bits me gino.

## Hal tak pahuncho

### Example 1: kinaara jo badhna rokta hai

`xabyab` lo. `a` ke baad hamesha `b` hai, to `a` ban jaata hai `ab`. Pehle `ab` ke baad `y` hai, par doosra ant me khada hai, to wahan kuch nahi judta. `ab` ke pehle `x` aur `y` hain. Final block `ab` hai, jahan `a`, `b` aur `ab` pahunchte hain.

**Kyun ye example?** `ab` ke baad sirf ek hi letter kabhi aata hai, phir bhi wo forced nahi hai.

### Brute force

Har block ko uski saari jagah dekh kar step by step badhao. 5 billion blocks ke liye ye namumkin hai.

### Optimal

Ek automaton state ke patterns ke ends same hain, to front wala rule har ek ko state ke sabse lambe pattern tak le jaata hai. Ant wala rule tab chalta hai jab koi transition utni hi jagahon wale state par jaaye. Us state ka sabse lamba pattern aur lamba hai, to states ko lambe se chhote kram me lo aur target ka final state copy karo. Har state ka size uske final state me jodo. Seed ko `r` ke prefix state se links par binary lifting karke dhoondho.

## Code likho

Input padho, `growSeeds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seed-block-forced-growth-run]]

Time complexity O(n + (n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: isliye badhana ki state ka ek hi transition hai. Aakhri jagah ke baad shaayad koi layer na ho.

**Jagahon ki barabar ginti matlab forced growth.**
