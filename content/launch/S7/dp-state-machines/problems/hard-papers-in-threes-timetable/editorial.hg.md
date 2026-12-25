## Samasya

**Padosi wale aur 3 ke multiple wale, dono niyam maanne wale timetables gino.**

```text
Input   Output
5       36
```

5 din me bina hard din wale 32 timetables hain, aur din 1, 3, 5 par hard wale 4, total 36.

## Samasya samjho

- Har din `H`, `E` ya `F` hai.
- Do `H` saath nahi aa sakte.
- `H` ki ginti 3 se divide karne par remainder 0 hona chahiye.

> **Note:** Hard dinon ki asli ginti nahi, sirf remainder chahiye, kyunki aakhri niyam bas wahi dekhta hai.

## Hal tak pahuncho

### Example 1: chhe counters me kya hai

1 din ke baad remainder 0 wale soft timetables 2 hain, aur remainder 1 wala hard 1. 2 din ke baad soft remainder 0 wale 4, soft remainder 1 wale 2, aur hard remainder 1 wale 2.

**Kyun ye example?** Isse dikhta hai ki ginti agle remainder par tabhi jaati hai jab hard din jude.

### Brute force

3 ki power n timetables likho aur jaancho. 30 din bhi bahut zyada hain.

### Optimal

Remainder `k` ke liye `soft[k]` aur `hard[k]` rakho. Naye soft din ke 2 nishaan hain, isliye `soft[k]` purane `soft[k]` aur `hard[k]` ke jod ka dugna hai. Naya hard din sirf soft din ke baad aata hai, to `hard[k]` purana `soft[k-1]` hai. `soft[0]` ko 1 se shuru karo aur ant me `soft[0]` aur `hard[0]` jodo.

## Code likho

Input padho, `countTimetables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hard-papers-in-threes-timetabl-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: E aur F ko ek nishaan ginna. Ye alag timetables hain, isliye soft din ka weight 2 hai.

**Jab niyam "k ka multiple" maange, to state me remainder rakho.**
