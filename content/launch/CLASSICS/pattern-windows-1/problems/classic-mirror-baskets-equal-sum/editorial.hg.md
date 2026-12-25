## Samasya

**Sabse kam changes batao jinse har aamne-saamne ke jode ka total ek ho jaye.**

```text
Input             Output
8 6               3
3 1 5 4 2 6 4 1
```

Total 6 par joda (4,2) free hai. (3,1), (1,4) aur (5,6) me ek-ek change lagta hai, to jawab 3 hai.

## Samasya samjho

- Total `t` tay hote hi har joda alag-alag socha ja sakta hai.
- Badli hui tokri `1` aur `m` ke beech hi rehni chahiye.
- Total sirf `2` se `2m` tak ho sakta hai.

> **Note:** Chuna gaya total zaroori nahi ki kisi shuruaati jode ka total ho.

## Hal tak pahuncho

### Example 1: ek joda aur uski cost line

`m` = 5 aur joda (4, 2) lo. Total 2 ko do changes chahiye. Total 3 se total 10 tak ek change kaafi hai, sirf total 6 ko chhodkar, jise zero chahiye. To 2 se 10 tak costs 2, 1, 1, 1, 0, 1, 1, 1, 1 hain.

**Kyun ye example?** Isse dikhta hai ki `m` kitna bhi bada ho, ek jode ki cost sirf chaar jagah badalti hai.

### Brute force

Har total aazmao aur har jode ki cost gino. Ye 200000 totals gunaa 50000 jode, yaani karib 10 billion steps hai.

### Optimal

`x ≤ y` wale jode ke liye har jagah cost 2 se shuru karo. `x + 1` se `y + m` tak 1 ghatao, aur `x + y` par 1 aur ghatao. Difference array har range ko constant time me rakhta hai: shuru me jodo aur end ke baad wapas lo. Totals par ek prefix sum har total ki poori cost de deta hai, aur sabse chhoti hi jawab hai.

## Code likho

Input padho, `fewestChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mirror-baskets-equal-s-run]]

Time complexity O(n + m) hai aur extra space O(m) hai.

Aam galti: Chhoti value ko `x` me rakhna bhool jana, jisse range galat banti hai.

**Jab har item ki cost kuch hi jagah badle, to costs ki jagah badlaav jodo.**
