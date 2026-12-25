## Samasya

**Van se street doori d ke andar ke ghar gino.**

```text
Input   Output
4 2     3
1 1     1
3 1
2 4
6 6
2 2 2
6 5 1
```

(2, 2) se d = 2 par ghar (1, 1), (3, 1) aur (2, 4) sab 2 doori par hain, aur (6, 6) 8 doori par.

## Samasya samjho

- Doori streets ke saath hai, seedhi line me nahi.
- Ek crossing ke ghar alag alag gine jaate hain.
- d, 0 ho sakta hai.

> **Note:** Pahunch wale points ek diamond banate hain. Diamond trees ke liye mushkil hai; seedhe sides wala square nahi.

## Hal tak pahuncho

### Example 1: diamond ko ghumana

Van (3, 3) par aur d = 2 lo, to U = 6, V = 0. Ghar (5, 3) ka u = 8, v = 2: dono U aur V se 2 ke andar. Ghar (4, 5) ka u = 9, v = -1: u 3 door hai, to bahar, aur sach me 1 + 2 = 3 > 2.

**Kyun ye example?** Isse dikhta hai ki do conditions milkar doori ke jod wali hi baat kehti hain.

### Brute force

Har sawaal par har ghar naapo: lagbhag 480 million checks.

### Optimal

|dx| + |dy| <= d theek tab hai jab |u - U| <= d aur |v - V| <= d. To (u, v) ke rectangle me ghar gino. Uski ginti u <= U + d walon me se u <= U - d - 1 wale ghatane par milti hai, dono me v range ke andar. Har sawaal ke ye do events aur gharon ko u se sort karo. Sorted v values par Fenwick tree ab tak ke ghar rakhta hai.

## Code likho

Input padho, `reachable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:houses-within-fault-van-reach-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: U - d tak ghatana, jisse square ki ek side ud jaati hai.

**45 degree ghumane se Manhattan doori do alag ranges ban jaati hai.**
