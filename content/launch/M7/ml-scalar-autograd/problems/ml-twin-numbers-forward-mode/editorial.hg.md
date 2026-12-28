## Samasya

**Saare outputs ke saare inputs ke liye slopes ki table bharo, twins ke saath aage ya ledger ke saath peeche, jisme kam passes lagen.**

```text
Input     Output
2         forward 1
1 3 5     3.000000
leaf 2    4.000000
leaf 3    7.000000
mul 0 1   reverse 1
pow 0 2   6.000000 3.000000 2.000000
add 2 3
2 3 4
3 1 5
leaf 1
leaf 2
leaf 3
mul 0 1
mul 3 2
4
```

Ek input aur teen outputs ka matlab ek forward pass. x = 2 par rate 1 ho to outputs ko rates 3, 4 aur 3 + 4 = 7 milte hain.

## Samasya samjho

- Constant leaf ka rate 0 hai aur uska column nahi, par wo doosre rates ko badalti hai.
- Row ek output ki hoti hai, column ek input ka.
- Jo output khud input hai, uski row mein sirf ek 1 hota hai.

> **Note:** Training mein das lakh inputs aur ek loss hota hai, isliye wo peeche jaati hai. Ek input aur kai outputs hon to forward theek hai, aur wo koi ledger nahi rakhta.

## Hal tak pahuncho

### Example 1: ek product aur uska square

Maan lo x1 = 3 aur x2 = 2, p = x1 * x2, y = p ka square. Sirf x1 hilao: p 6 hai, rate 1 * 2 + 3 * 0 = 2, aur y 36 hai, rate 2 * 6 * 2 = 24. Sirf x2 hilao: p ka rate 3 aur y ka rate 36 hai.

**Kyun ye example?** Wahi values do baar nikalti hain, sirf rates alag hain: yahi doosre pass ki keemat hai.

### Brute force

Har node ko har input ke slope ki list do. Ye sahi hai, par har operation `n` steps leta hai, chahe output ek hi ho.

### Optimal

Twin school ki calculus ke rules maanta hai: sum mein rates judte hain, product har rate ko doosri value se guna karta hai, aur `pow`, `tanh` aur `exp` rate ko apne local slope se guna karte hain. Input `j` par rate 1 wala pass column `j` deta hai. `m` chhota ho to `Entry` ek baar chalao aur har output settle karo, beech mein saare nodes wipe karke.

## Code likho

Input padho, `slope_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k * min(n, m)) hai aur extra space O(k + n * m) hai.

Aam galti: Sirf inputs wipe karna. Beech ke nodes ke slopes agli row mein phir neeche jaate hain.

**Forward: ek input sab par kya karta hai. Reverse: sab ek output par kya karte hain.**
