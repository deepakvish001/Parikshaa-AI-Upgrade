## Samasya

**Sorted results mein diye hue result se kitne behtar aur kitne barabar hain, comparator se diye kisi bhi order mein?**

```text
Input         Output
3 3 2         1 1
12 0          1 1
10 1
15 0
300 450 410
1 12 0
2 410
```

Race ka order (10, 1), (12, 0), (15, 0) hai: (12, 0) se pehle ek result hai aur ek uske barabar.

## Samasya samjho

- `edge` na type jaanta hai na order; use element size aur comparator milta hai.
- Behtar results shuru ka block hain, barabar unke baad.
- Dono numbers do gintiyon se aate hain.

> **Note:** `edge` ka jawab khud `n` bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: barabar results ka block

Lambi pehle sort ki hui jumps 500, 400, 400, 400, 300 hain aur key 400. `past = 0` par sirf 500 ginti mein hai, jawab 1. `past = 1` par teeno 400 bhi, jawab 4. Behtar 1, barabar 4 - 1 = 3.

**Kyun ye example?** do searches beech ke elements chhue bina dono numbers de deti hain.

### Brute force

Har query mein har result padh kar gino, lagbhag 900 million comparisons. `bsearch` se ek barabar element dhoondh kar bahar chalna bhi behtar nahi jab hazaaron results barabar hon.

### Optimal

`lo = 0` aur `hi = n` rakho. Beech mein element ka address bytes se nikalo aur `cmp(element, key)` call karo. Negative ho, ya `past` ke saath zero, to `lo` ko `mid + 1` karo, warna `hi` ko `mid`. Jab dono milen to `lo` hi ginti hai. Har query mein lagbhag 30 comparisons lagte hain.

## Code likho

Input padho, `edge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m + q) log n) hai aur extra space O(n + m) hai.

Aam galti: bsearch ke hit se chalna, jo ties par slow hai, ya `hi` ko `n - 1` se shuru karna.

**Barabar walon ke block ke liye uske dono kinare dhoondho.**
