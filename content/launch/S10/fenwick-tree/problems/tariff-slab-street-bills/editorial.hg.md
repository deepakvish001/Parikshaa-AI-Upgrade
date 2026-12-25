## Samasya

**Gharon ki ranges par units badhte hain; ek range ka paisa batao, har ghar uske apne rate par.**

```text
Input       Output
5 6         100
2 5 1 4 3   10
1 2 4 10    52
2 1 5       64
2 3 3
1 1 3 2
2 3 5
2 1 2
```

Har jawab ghar-ghar units guna rate jodta hai, to barabar units alag gharon me alag paisa hain.

## Samasya samjho

- Rates poore samay fixed hain.
- Order units badhata hai, rupaye nahi; rupaye rates par nirbhar hain.
- Totals karib 10^15 tak jaate hain, to 64-bit integers lo.

> **Note:** Orders aur sawaal dono poori street cover kar sakte hain.

## Hal tak pahuncho

### Example 1: ek order, do sawaal

Rates 3, 2, 5, 1 se R = 0, 3, 5, 10, 11. Ghar 2..3 par 4 units ka order. Ghar 1..3 ke liye A = 4 aur B = 4·3 = 12, to bill 4·10 − 12 = 28. Ghar 1..4 ke liye order khatam ho chuka hai: A = 0 aur B = 12 − 4·10 = −28, to bill 28 hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki order ke andar A = x hai, aur uske baad poora order ek constant hai.

### Brute force

Order ka har ghar badlo aur sawaal ka har ghar jodo. 10^10 tak steps.

### Optimal

R(i) pehle i rates ka jod hai. l..r par x units ka ek order ghar 1..i ke bill me jodta hai: i < l ho to kuch nahi, andar ho to x·R(i) − x·R(l−1), aur i > r ho to constant x·R(r) − x·R(l−1). To bill(1..i) = A(i)·R(i) − B(i) likho. A ko l..r par x milta hai. B ko l se x·R(l−1) aur r+1 se minus x·R(r) milta hai. A aur B dono differences wale binary indexed tree me prefix sum se padhe jaate hain. Jawab bill(1..r) minus bill(1..l−1) hai.

## Code likho

Input padho, `streetBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tariff-slab-street-bills-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: R(i) ki jagah i lagana, jisse har ghar ka rate barabar ho jaata hai, ya B ko r+1 ke bajaye r par band karna.

**Range add aur range sum me position ki ginti ki jagah koi bhi fixed weight aa sakta hai.**
