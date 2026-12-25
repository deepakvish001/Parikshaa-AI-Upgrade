## Samasya

**Cartons ke wo pairs gino jinka total k se divide ho aur suppliers alag hon.**

```text
Input       Output
5 5         2
3 7 2 8 5
1 2 1 1 2
```

Totals 3 + 7 = 10 aur 7 + 8 = 15, 5 se divide hote hain aur suppliers 1 aur 2 milte hain. Baaki achhe totals me dono cartons supplier 1 ke hain, isliye wo nahi ginte.

## Samasya samjho

- `units[i]` tay karta hai ki total se `k` size ke crates poore bharte hain ya nahi.
- `supplier[i]` achhe total wale pair ko bhi rok sakta hai.
- Jawab 2^31 se bada ho sakta hai, isliye 64-bit number me rakho.

> **Note:** Total ke liye har carton ka sirf `k` se bhaag dene par remainder matter karta hai.

## Hal tak pahuncho

### Example 1: barabar cartons, mile-jule suppliers

`k = 6` lo, 3 bars ke chhe cartons, aur suppliers 1, 1, 1, 2, 2, 3. Har pair ka total 6 hai. Kul 15 pairs hain. Supplier 1 ke andar 3 pairs hain, supplier 2 ke andar 1. To 15 - 3 - 1 = 11 pairs jud sakte hain.

**Kyun ye example?** Yahan har total theek hai, to sirf supplier wala niyam jawab badalta hai. Isse saaf dikhta hai ki kya ghatana hai.

### Brute force

Har pair par dono niyam check karo. 80000 cartons par ye karib 3 billion checks hain, limit se bahut zyada.

### Optimal

Current carton ka remainder `r` maano. Partner ko remainder `(k - r) % k` chahiye, aur doosra `% k` 0 ko 0 par bhejta hai. Ek map pehle ke cartons ko remainder se gine, doosra (remainder, supplier) se. Pehli ginti me se doosri ghatao, to pehle aaye sahi partners milte hain. Use jodo, phir current carton dono maps me daalo. Jodne se pehle poochhne se carton khud se pair nahi banata aur koi pair do baar nahi ginta.

## Code likho

Input padho, `mergeablePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:return-cartons-two-supplier-pa-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Doosra `% k` chhod kar `k - r` dhoondhna. Tab remainder 0 wale cartons ek doosre ko kabhi nahi milte.

**Saare partners gino, phir mana wale ghata do.**
