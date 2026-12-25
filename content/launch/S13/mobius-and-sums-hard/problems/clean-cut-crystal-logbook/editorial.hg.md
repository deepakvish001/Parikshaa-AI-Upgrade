## Samasya

**Clean settings ki un lists ko gino jo n gram par ek ke baad ek chal sakti hain.**

```text
Input   Output
6       8
```

6 gram se khaali log, chaar akele cuts aur do cuts wale teen logs bante hain. Setting 4 clean nahi hai, to [4] nahi hai. Total 8.

## Samasya samjho

- Settings ka order matter karta hai: [2, 3] aur [3, 2] do logs hain.
- Dust ka koi asar nahi, kyunki sirf round kiya hua weight ginta hai.
- Log tabhi possible hai jab uski settings ka product n se zyada na ho.

> **Note:** `⌊⌊n / i⌋ / j⌋` aur `⌊n / (i · j)⌋` ek hi hain. Poora solution isi baat par khada hai.

## Hal tak pahuncho

### Example 1: das gram

n = 10 lo. Product 1 se 10 tak ke logs 1, 1, 1, 1, 1, 3, 1, 1, 1 aur 3 hain. Product 6 ke [6], [2, 3] aur [3, 2] hain. Product 8 ka sirf [2, 2, 2] hai. Sum 14 hai.

**Kyun ye example?** Ye ginne ka doosra tareeka dikhata hai: exact product se.

### Brute force

10^9 gram par har setting try karna sirf pehle cut ke liye 10^9 steps hai.

### Optimal

`F(x)` ko x gram ke logs maano aur `exact[v]` ko product v wale logs. Sieve chhote v ke liye `exact` bharta hai, kyunki aakhri setting i product v ko `v · i` tak le jaati hai. Bade x ke liye pairs (setting i, baaki ka product v) gino jahan `i · v ≤ x`. Inhe √x par baanto: chhote i par `F(x / i)` lo, chhote v par `x / v` tak ki clean settings ki ginti lo. Ye ginti `Σ μ(d) · ⌊x / d²⌋` hai. Saare arguments n ke quotients hain.

## Code likho

Input padho, `countLogs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clean-cut-crystal-logbook-run]]

Time complexity O(n^(2/3) · log n) hai aur extra space O(n^(2/3)) hai.

Aam galti: jo setting khud square nahi hai use clean maan lena. 8 aur 12 clean nahi hain.

**Floor ka floor ek hi floor hai, to sirf karib 2√n states hain.**
