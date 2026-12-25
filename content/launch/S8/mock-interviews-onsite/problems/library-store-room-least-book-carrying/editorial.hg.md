## Samasya

**Wo branch chuno jahan saare crates le jaane ka kharch sabse kam ho.**

```text
Input       Output
5           2 20
1 2 1 4 3
1 2
1 1
2 3
2 1
```

Branch 1 ka kharch 34 hai. Branch 2 par jaane se 9 crates 2 paas aate hain aur 2 crates 2 door, to 20 milta hai, jo best hai.

## Samasya samjho

- `crates[i]` branch `i` ka weight hai.
- Branch `i` ki sadak chhote number wali branch `p` tak jaati hai.
- Barabari me sabse chhota number.

> **Note:** Parents ke number chhote hain, to seedhe loops tree me upar-neeche chal sakte hain.

## Hal tak pahuncho

### Example 1: ek sadak paar khisakna

Maano kul crates 10 hain aur 3 lambai ki sadak ke paar wale padosi ke peeche 7 crates hain. Wahan jaane se 7 crates 3 paas aur 3 crates 3 door hote hain: kharch 3 · (10 − 14) = −12 se badalta hai.

**Kyun ye example?** Isse dikhta hai ki ek move ko sirf do numbers chahiye, naya walk nahi.

### Brute force

Har branch se poora tree chalo aur crates guna distance jodo. 50000 branches par ye 2.5 billion steps hain.

### Optimal

Pehle branch 2 se aage loop chalakar branch 1 se har distance nikaalo aur wahan ka kharch jodo. Ulta loop chalakar har branch ke crates uske parent me jodo. Phir seedha chalo: store room `p` se child `v` par le jaane se `sub[v]` crates `w` paas aate hain aur `W − sub[v]` crates `w` door, to `cost[v] = cost[p] + w · (W − 2·sub[v])`.

## Code likho

Input padho, `bestBranch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-store-room-least-book-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: kharch ke liye int lagana, ya formula me `W − sub[v]` likhna.

**Tree me padosi ka jawab dobara use karo: sirf sadak paar karne wali cheez badalti hai.**
