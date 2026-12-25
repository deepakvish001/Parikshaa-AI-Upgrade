## Samasya

**Ek aise calendar ke `n` mahino tak paudhon ki dono ginti chalao jisme har `k`-we saal me ek extra mahina hota hai.**

```text
Input         Output
2 7 2 3 0 1   116
2 1
```

Saal 1 aur 2 milkar 5 mahine lete hain, aur saal 3 ke 2 mahine bachte hain. Unhe chalane par 116 paudhe milte hain.

## Samasya samjho

- Ek mahina (chhote, bade) jodi ka ek tay badlav hai.
- Cutting numbers har saal dohrate hain, aur lamba saal har `k` saal me.
- `n` 10^18 ho sakta hai, to mahine ek-ek karke nahi ginn sakte.

> **Note:** `x` number wala mahina (chhote, bade) ko (x·bade, chhote + bade) banata hai.

## Hal tak pahuncho

### Example 1: ek mahine wala calendar

Ek mahina number 2 ka lo, `d = 1`, `k = 2`, aur shuru me ek bada paudha. Saal 1 se (2, 1) milta hai. Saal 2 se (2, 3), aur phir extra mahine me (3, 5). 3 mahino ke baad 8 paudhe hain.

**Kyun ye example?** Isse dikhta hai ki extra mahina state badalta hai aur `n` me se ek mahina bhi leta hai.

### Brute force

Mahine ek-ek karke chalo aur dono numbers badlo. Ye `O(n)` hai, 10^18 ke liye bahut slow.

### Optimal

Har mahine ko 2 by 2 matrix likho. Mahino ko kram se guna karke year matrix `Y` banao, har nayi matrix left se. `k` saal ka block `k·m + 1` mahino ka hai, aur uski matrix `E · Y^k` hai, jahan `E` extra mahina hai. `Y^k` repeated squaring se nikaalo. Block ko `n` divided by uski lambai ki power do. Bache mahino ke liye `Y` ko poore saalon ki ginti tak lagao, phir pehle kuch mahine ek-ek karke. Jo bachta hai wo block se chhota hota hai, to usme koi extra mahina chhupa nahi hota.

## Code likho

Input padho, `plantsAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nursery-calendar-with-long-yea-run]]

Time complexity O(m + log n) hai aur extra space O(1) hai.

Aam galti: block ko `k·m` mahine ginna, ya matrices ko ulte kram me guna karna.

**Pattern ke andar pattern matlab power ke andar power.**
