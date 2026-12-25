## Samasya

**Har bachche aur har jhoole ki haan ya na wali table kaise banate hain?**

```text
Input     Output
1         10
2 2       01
110 130
100 120
125 140
```

Sample 1 mein jhoola 0 100 se 125 cm aur jhoola 1 120 se 140 cm leta hai. 110 cm wale bachche ko `10` milta hai, aur 130 cm wale ko `01`.

## Samasya samjho

- Rows bachche hain aur columns jhoole.
- Dono limits allowed range mein aati hain.

> **Note:** alag length wale do 1-D arrays seedhe compare nahi ho sakte.

## Hal tak pahuncho

### Example 1: teen bachche aur do jhoole

Heights 100, 120, 140 aur limits `low = [110, 90]`, `high = [150, 120]` lo. Heights ke column ki shape `(3, 1)` hai. Use `(2,)` shape wale `low` se compare karne par `(3, 2)` table milti hai. `high` ke saath bhi yahi hota hai. 100 cm wala bachcha pehle jhoole par fail aur doosre par pass hai, to uski row `01` hai.

**Kyun ye example?** ek naya axis teen alag bachchon ko teen rows bana deta hai, aur har row saari limits se milti hai.

### Brute force

Do loops, ek bachchon par aur ek jhoolon par, `low[j] <= h <= high[j]` jaanchte hain. Padhna aasaan hai aur chalna dheema, aur table ek-ek cell se bharti hai.

### Optimal

`h = height[:, np.newaxis]` likho. Phir `h >= low` neeche wali limit ki table hai aur `h <= high` upar wali ki. Unhe `&` se jodo, jo cell-by-cell chalta hai. Arrays par `and` shabd nahi chalta.

## Code likho

Input padho, `ride_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * m * n) hai aur extra space O(m * n) hai.

Aam galti: naya axis heights ke bajaye limits par lagana. Table palti hui aati hai, shape `(n, m)` ke saath.

**Jis array ko column shape milti hai wahi tay karta hai ki rows ka matlab kya hai.**
