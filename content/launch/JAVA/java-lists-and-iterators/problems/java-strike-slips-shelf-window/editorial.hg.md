## Samasya

**List ki ek window ke andar marker aur uske padosi ek hi walk mein kaise hatayein?**

```text
Input           Output
7 1             1
4 5 0 6 7 0 8   4
1 7
```

Pehli slip 5 aur 6 ko saath le jaati hai. Doosri 7 ko, jo ab uske theek pehle hai, aur 8 ko.

## Samasya samjho

- Slip se pehle wali book wo hai jo abhi bhi rakhi hui aakhri hai, input wali nahi.
- Slip ke theek baad wali slip nahi khaayi jaati; uski apni baari aati hai.
- View ke bahar kuch nahi badalna chahiye.

> **Note:** har `next()` ya `previous()` ke baad `remove()` sirf ek baar chalta hai.

## Hal tak pahuncho

### Example 1: slips ki chain

Window 1 2 0 0 lo. Walk 1 aur 2 rakhti hai, to `kept` 2 hai. Pehla 0 hata; `previous()` 2 deta hai aur wo bhi hata. Agla record slip hai, to walk peeche jaati hai. Wo 0 hata, phir 1. Window khaali hai.

**Kyun ye example?** ye dikhata hai ki pahunch aakhri padhe record se bhi peeche jaati hai, isliye counter chahiye.

### Brute force

`part` par index se loop chalao, `get` aur `remove(i)` ke saath. Jawab sahi hain, par har call linked list par chalti hai, to 100000 records par billions steps lagte hain.

### Optimal

`part.listIterator()` lo aur ab tak rakhi books gino. Slip par `remove()` call karo. `kept` zero se zyada ho to `previous()` aur `remove()` karo aur ginti ghatao. Phir `next()` dekho: book ho to hatao, warna `previous()` call karo taaki slip dobara padhi jaaye. `part` view hai, isliye `line` bhi saath chhoti hoti hai.

## Code likho

Input padho, `strike` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: lagaataar do baar `remove()` call karna, jo `IllegalStateException` deta hai, ya `for`-each ke andar hatana, jo `ConcurrentModificationException` deta hai.

**Pehle chalo, phir hatao: iterator ke har kadam par ek hi removal.**
