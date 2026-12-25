## Samasya

**Items ko is test se baanto ki price `cap` tak hai ya nahi, aur dono shelves print karo.**

```text
Input      Output
4 50       budget 2: soap, chai
soap 40    premium 2: ghee, oil
ghee 500
chai 20
oil 120
```

`cap` `50` ke saath `40` aur `20` test pass karte hain, `500` aur `120` fail. Har shelf input ka order rakhti hai.

## Samasya samjho

- Test ke sirf do jawab hain, isliye theek do shelves hain.
- `cap` ke barabar price `budget` mein jaata hai.
- Kisi shelf par kuch na aaye, tab bhi uski line aani chahiye.

> **Note:** khaali stream ko join karne par khaali string milti hai, isliye `-` ke liye alag check chahiye.

## Hal tak pahuncho

### Example 1: ek taraf khaali

`cap` = `8` lo, items `nib 8` aur `ink 3`. Dono `price <= 8` pass karte hain. `true` list `nib, ink` hai; `false` list hai par khaali, to uski line `premium 0: -` hai.

**Kyun ye example?** isme dono traps hain, barabar price aur khaali shelf.

### Brute force

Har shelf ke liye ek loop chalao aur `+=` se naam jodo. Har `+=` ab tak bani string copy karta hai, isliye lambi shelf slow ho jaati hai.

### Optimal

`Collectors.partitioningBy(test)` data kuch bhi ho, `true` aur `false` do entries wala map deta hai. Isliye `get(false)` khaali list hoti hai, `null` kabhi nahi. Har list ka size count hai, aur naam `Collectors.joining(", ")` se jodo, ya list khaali ho to `-` likho. Poora kaam items par ek pass mein ho jaata hai.

## Code likho

Input padho, `shelves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: boolean key ke saath `groupingBy` lagana; jo group aaya hi nahi uski key nahi banti, aur `get` `null` deta hai.

**Haan ya na wale bantwaare mein `partitioningBy` dono taraf hamesha deta hai.**
