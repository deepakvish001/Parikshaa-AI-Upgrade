## Samasya

**Har customer ke liye `low` se `high` tak keemat wale toys gino.**

```text
Input            Output
5 4              3
40 10 30 10 50   0
10 30            3
11 29            1
30 100
50 50
```

Sort karne ke baad keemtein 10, 10, 30, 40, 50 hain. Range 10 se 30 inme se pehle teen ko dhakti hai.

## Samasya samjho

- Range ke dono sire shamil hain.
- List saare customers ke liye wahi rehti hai.
- Jis range me koi toy nahi, uska jawab 0 hai.

> **Note:** Sort karne se sirf kram badalta hai, ye nahi ki range me kitni keemtein hain.

## Hal tak pahuncho

### Example 1: sire par barabar keemtein

Keemtein 8, 3, 8, 5 aur range 4 se 8 lo. Sort karke 3, 5, 8, 8. Pehli keemat jo kam se kam 4 hai, index 1 par hai. 8 se badi pehli keemat end ke paar, index 4 par hai. Ginti 4 - 1 = 3.

**Kyun ye example?** Do toys ki keemat theek `high` hai, to doosri search ka chunav yahan dikhta hai.

### Brute force

Har customer ke liye saare `n` toys par chalo. Ye `n · q` hai, yaani 1.6 billion checks tak.

### Optimal

Keemtein ek baar sort karo. Ab range ke toys ek block me hain. Block pehli keemat `≥ low` se shuru hota hai aur pehli keemat `> high` se theek pehle rukta hai. Binary search dono positions dhoondhta hai, aur unka fark jawab hai. Bina toy wali range me dono positions barabar aati hain, to jawab 0 bina extra code ke milta hai.

## Code likho

Input padho, `countInRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-price-range-customers-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: dono siron par ek jaisi search lagana, jisse theek `high` wale toys chhoot jaate hain.

**Ek baar sort karo, phir har range ki ginti do binary search hai.**
