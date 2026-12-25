## Samasya

**Ledger ke saare editions rakho, ek panna badalne ya doosre edition se range chipkane do, aur range totals batao.**

```text
Input       Output
5 8         39
1 2 3 4 5   23
1 0 2 10    25
1 1 4 20    33
3 2 1 5
2 0 2 2 3
3 3 1 5
2 2 0 1 2
3 4 2 4
3 2 2 4
```

Edition 3 edition 0 se shuru hota hai aur panne 2 aur 3 edition 2 se leta hai, to wo 1 10 3 4 5 dikhata hai aur total 23 hai.

## Samasya samjho

- Kind 1 ya 2 ka order naya edition banata hai; kind 3 nahi banata.
- Paste me panne ki jagah wahi rehti hai: `u` ka panna `l` panne `l` par aata hai.
- `v` aur `u` dono koi bhi purane edition ho sakte hain.

> **Note:** History par ek hi badalne wale array ke saath chalne wali offline tricks yahan toot jaati hain, kyunki paste ko ek saath do editions chahiye.

## Hal tak pahuncho

### Example 1: purana panna wapas chipkana

Panne 2 4 6 8 lo. Edition 1 panne 2 par 9 likhta hai. Edition 2 edition 0 ke panne 1 se 2 ko edition 1 par chipkata hai, to wo phir 2 4 6 8 padhta hai. Edition 1 ab bhi 2 9 6 8 hai.

**Kyun ye example?** Isse dikhta hai ki paste ek edition ko padhta hai aur ek alag naya edition likhta hai.

### Brute force

Sirf orders rakho aur har panna padhne ke liye unme peeche jao. 30000 panne aur 20000 orders ke saath ek report me laakhon steps lag sakte hain.

### Optimal

Har node apni range ka total rakhta hai. Paste me `v` aur `u` ke trees par saath chalo. Node ki range `l..r` ke bahar ho to `v` ka node rakho. Poori andar ho to `u` ka node hi lauta do, kyunki editions kabhi badalte nahi aur share karna safe hai. Sirf aadhe dhake nodes naye bante hain, aur wo O(log n) hote hain.

## Code likho

Input padho, `ledgerSums` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ledger-paste-range-from-editio-run]]

Time complexity O(n + q log n) hai aur extra space O(n + q log n) hai.

Aam galti: panna-panna copy karna, jisse ek order me n tak nodes bante hain.

**Versions poore subtrees share kar sakte hain, sirf raaste ki doosri side hi nahi.**
