## Samasya

**Har sawaal ke liye walking distance d ke andar pehle se rakhi files gino.**

```text
Input     Output
6         1
1 2 3     2
1 5 5     2
2 3 3 1
1 4 3
2 3 3 2
2 4 4 2
```

(3, 3) par d = 1 wala pehla sawaal sirf (2, 3) ki file dekhta hai. (4, 3) aane ke baad d = 2 do files dekhta hai; (5, 5) doori 4 par hai.

## Samasya samjho

- Doori dono differences ka jod hai, bada wala difference nahi.
- Sirf pehle wale events ginte hain.
- Theek d doori wali file ginti hai.

> **Note:** Sawaal ki pahunch diamond hai, aur Fenwick tree ko seedhe rectangles pasand hain.

## Hal tak pahuncho

### Example 1: chaar nokon wala ek diamond

Clerk (5, 5) par, d = 3, to u = 10 aur v = 0. Files (5, 8), (8, 5), (8, 8) ke (u, v) = (13, −3), (13, 3), (16, 0) hain. Pehli do me u ≤ 13 aur v −3..3 me hai, to ginti hain. Teesri me u = 16 > 13.

**Kyun ye example?** Nok theek edges par hain, jahan one-off galtiyan pakdi jaati hain.

### Brute force

Har pehle wali file tak doori naapo. 34000 events me worst case me lagbhag 144 million doori.

### Optimal

|x − a| + |y − b|, |u − u'| aur |v − v'| me se bada hai, jahan u = x + y aur v = x − y. To diamond wo square hai: u [U−d, U+d] me aur v [V−d, V+d] me. u, U+d tak gino aur U−d−1 tak wala ghatao. Har hisse me teen shartein hain: time, u aur v. Steps ki list ko time se halves me todo, u par merge karo, files ko compressed v wale Fenwick tree me daalo, aur v ki range poochho.

## Code likho

Input padho, `filesNearby` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-cabinets-within-walking-run]]

Time complexity O(q log^2 q) hai aur extra space O(q) hai.

Aam galti: x aur y me seedha square ginna, ya u ko U−d tak ghatana.

**x + y aur x − y lene par Manhattan doori square ban jaati hai.**
