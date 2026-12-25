## Samasya

**Har badlaav ke baad batao ki kam se kam kitni seats khali rahengi.**

```text
Input    Output
3 3 3    0
3 1 1    1
2 2 2    2
1 2 1
2 1 1
1 1 -1
```

Pehle badlaav ke baad limits 3, 2, 1 hain aur 2-2 seats ki teen committees, to saari 6 seats bharti hain. Committee 1 me teesri seat se 6 limits par 7 seats ho jaati hain.

## Samasya samjho

- Ye members se committees tak ka flow hai jahan har jode par zyada se zyada ek seat chalti hai.
- Limit ya committee ka badlaav hamesha theek ek ka hota hai.
- Jawab har badlaav ke baad chahiye.

> **Note:** Minimum cut committees ka ek set chunta hai; symmetry se sabse accha set kuch sabse badi committees hi hota hai.

## Hal tak pahuncho

### Example 1: ek badi committee

Limits 2, 0 aur committees 2 aur 0 seats ki lo. Akeli sabse badi committee ko member 1 zyada se zyada 1 seat deta hai aur member 2 kuch nahi. To kami 1 hai, jabki totals barabar hain.

**Kyun ye example?** Isse dikhta hai ki totals kaafi kyun nahi aur `min(a[i], t)` kahan se aata hai.

### Brute force

Sabse badi committee se bharo aur sabse zyada jagah wale members lo. Ek baar bharne me members ko lagbhag `m` baar sort karna padta hai, har badlaav par bahut slow.

### Optimal

Khali seats 0 aur har `t` par (`t` sabse badi committees ki seats minus `min(a[i], t)` ka sum) me sabse bada hai. In values ko max segment tree me rakho. `a[i]` ko `x` se badhane par `t = x + 1` se saari values ghatti hain. Size `v` wali committee ko badhana ho to sorted order me us size ki pehli committee badhao, jisse wahan se saari values badhti hain; ghatane me aakhri lo. Kitni committees me kam se kam `v` seats hain, ye ginti wo jagah turant deti hai.

## Code likho

Input padho, `emptySeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:committee-seats-left-empty-dai-run]]

Time complexity O(n + m + q log m) hai aur extra space O(n + m) hai.

Aam galti: barabar group ki pehli ya aakhri jagah ke bajay committee ki apni jagah par seat badalna, jisse sorted order toot jaata hai.

**Jo cut ki shart prefixes ka maximum ho, use aksar suffix additions se zinda rakha ja sakta hai.**
