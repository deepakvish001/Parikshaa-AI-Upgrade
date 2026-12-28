## Samasya

**Jab heads ke blocks keys aur values share karte hain, to har query head ke liye aakhri token ka output do aur gino ki kitna rakha jaata hai.**

```text
Input       Output
1           2
2 1 2 1 1   0.500000
0 1         0.731059
1
1
0
1
```

Do query heads ek notebook padhte hain. Unke sawaal alag hain, 0 aur 1, isliye wahi values 0 aur 1 unhe 0.5 aur 0.731059 deti hain.

## Samasya samjho

- `kept` `2 * G * h` hai; query heads ki ginti isme nahi aati.
- Padosi heads share karte hain, `H / G` ke blocks mein.
- Root mein `h` hai, ek head ki query ki length.

> **Note:** `G = 1` ko multi-query kehte hain, `G = H` aam attention hai, aur aaj ke zyadatar bade models beech mein hain.

## Hal tak pahuncho

### Example 1: shapes

H = 6, G = 2, h = 4, n = 10. Queries (2, 3, 4), keys ghumakar (2, 4, 10): scores (2, 3, 10). Values (2, 10, 4) ke saath output (2, 3, 4) hai, jise (6, 4) padhte hain.

**Kyun ye example?** Saare numbers alag hain, isliye galat axis turant dikh jaata hai.

### Brute force

Har head ke liye saare tokens par chalo aur formula lagao. 20,000 tokens aur 4 numbers wale 16 heads par ye millions Python steps hain.

### Optimal

Keys aur values saare tokens ke liye nikalo, query sirf aakhri ke liye. `(n, G, h)` mein reshape karo aur heads wala axis aage lao. Queries ko `(G, H/G, h)` mein baanto. Ek batched product scores deta hai; sabse bada ghatao, normalise karo, aur values se multiply karo.

## Code likho

Input padho, `last_token_heads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d G h + n H h) hai aur extra space O(n (G h + H)) hai.

Aam galti: `(n, G*h)` ko seedha `(G, n, h)` mein reshape karna. Shape sahi dikhta hai, par alag tokens aur heads ki rows mil jaati hain.

**Heads poochte hain, notebooks share hoti hain, aur memory sirf notebooks leti hain.**
