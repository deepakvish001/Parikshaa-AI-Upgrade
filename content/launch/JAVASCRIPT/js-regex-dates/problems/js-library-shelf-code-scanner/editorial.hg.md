## Samasya

**Do objects apne apne text mein kaise chalein aur yaad rakhein ki kahan ruke the?**

```text
Input             Output
CS101 and MA202   CS101 0
PH303             PH303 0
5                 MA202 10
A next            none
B next            CS101 0
A next
A next
A next
```

A apna pehla code dhoondhta hai, phir B apne text par kaam karta hai. A `CS101` ke baad se chalta hai, baad mein kuch nahi milta, aur isliye phir `CS101` se shuru karta hai.

## Samasya samjho

- Position har scanner ki alag hai.
- Code ko uske asli padosiyon se jaancha jaata hai, search kahin se bhi shuru ho.

> **Note:** fail hone par `exec` khud `lastIndex` ko 0 kar deta hai.

## Hal tak pahuncho

### Example 1: word ke beech se search

`KAB555 MN777` lo aur `seek(1)` call karo. Search index 1 se shuru ho sakti hai, jahan `AB555` hai. Lookbehind index 0 padhta hai aur `K` dekhta hai, isliye ye jagah mana. Search aage badhti hai aur index 7 par `MN777` milta hai. `text.slice(1)` mein `AB555` shuru mein dikhta aur pass ho jaata.

**Kyun ye example?** isse der se shuru karne aur text kaatne ka fark dikhta hai.

### Brute force

Start indexes par loop chalao aur har baar paanch characters aur do padosi jaancho. Sahi, par lamba.

### Optimal

Har object ko `g` wala apna pattern do. `seek(p)` `lastIndex` mein `p` likhta hai. `next()` `exec` call karta hai: engine `lastIndex` se search karta hai, lookarounds phir bhi poori string dekhte hain, success par `lastIndex` match ke theek baad rehta hai, aur failure par 0 ho jaata hai. Statement ke saare rules yahi behaviour hain, isliye object ko koi extra field nahi chahiye.

## Code likho

Ek `CodeScanner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * length) hai aur extra space O(length) hai.

Aam galti: class ke bahar ek hi global pattern rakhna; tab ek shelf doosri ki position hila deti hai.

**Global pattern ki yaaddasht hoti hai, isliye pata ho ki wo kiska hai.**
