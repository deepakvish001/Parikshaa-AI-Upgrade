## Samasya

**Causal attention chalao jisme kai query heads ek hi keys aur values padhte hain.**

```text
Input       Output
1           2.000000 2.000000
2 2 2 1 1   4.000000 5.810297
1.00 0.00
0.00 1.00
1.00 1.00
0.00 3.00
0.00
1.00
2.00
6.00
```

Ek set dono heads ke kaam aata hai. Query 0 dono keys ko barabar maanta hai aur 4 deta hai; query 3 ko key 1 pasand hai aur wo 5.8103 deta hai.

## Samasya samjho

- `Q` mein `H` heads hain, `K` aur `V` mein sirf `G`.
- `G = H` seedha attention hai, aur `G = 1` mein saare heads ek set baantte hain.
- Output ki poori chaudai `H * s` hi rehti hai.

> **Note:** Baantne se model ke likhte samay memory bachti hai: sirf keys aur values store hote hain, query kabhi nahi. 8 query heads aur 2 sets ho to store seedhe attention ka chauthai hai.

## Hal tak pahuncho

### Example 1: chhe heads, teen sets

`H = 6` aur `G = 3` ho to har set 6 / 3 = 2 heads ke liye hai. Heads 0 aur 1 set 0 lete hain, heads 2 aur 3 set 1, heads 4 aur 5 set 2.

**Kyun ye example?** Sets ko taash ke patton ki tarah baantne par 0, 1, 2, 0, 1, 2 milta, jo doosra hi model hai.

### Brute force

Teen loops: heads, tokens aur pehle ke tokens par. 16 heads aur 500 tokens par ye 20 lakh scores hain, har ek dheemi Python mein ek dot product.

### Optimal

Har product ko `(n, heads, s)` mein reshape karo aur head axis ko aage laao. Har set ko lagataar `H / G` baar dohrao, taaki `K` ka slice `h` ab head `h` ka ho. Ek batched product saare scores deta hai. Baad ke tokens par minus infinity rakho, har row se sabse bada score ghatao aur `exp` lo. Values se multiply karo, head axis wapas le jaao aur jod do.

## Code likho

Input padho, `shared_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 * H * s) hai aur extra space O(n^2 * H) hai.

Aam galti: Seedha `reshape(H, n, s)` karna. Shape sahi dikhta hai par alag tokens ke numbers mil jaate hain; axes ko ghumana hai, sirf naam nahi badalna.

**Sets ko unke padosi heads ke liye dohrao, baaki wahi attention hai jo tum jaante ho.**
