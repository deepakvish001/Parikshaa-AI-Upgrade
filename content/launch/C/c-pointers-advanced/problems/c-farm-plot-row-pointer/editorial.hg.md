## Samasya

**Functions do-dimensional array ko badlen aur bina sab dobara gine totals sahi kaise rakhen?**

```text
Input       Output
2           3
1 0 2 0 0   3
0 3 0 0 0   6
3           6
2 1
3 2
4
```

Pehli ginti mein row totals 3 aur 3, column totals 1, 3, 2, 0, 0 aur plot total 6 aata hai.

## Samasya samjho

- `int (*plot)[5]` 5 numbers ki ek row ka pointer hai, isliye `plot + 1` agli row hai.
- Rows ki ginti type ka hissa nahi, use alag se dena padta hai.

> **Note:** `int **plot` alag type hai: 2-D array mein memory mein row pointers ki koi table nahi hoti.

## Hal tak pahuncho

### Example 1: ek kyaari badalti hai

2 paudhon wali kyaari mein 7 ho jaate hain. Fark 5 hai. Uski row ka total, column ka total aur plot ka total 5 badhte hain, baaki sab wahi rehte hain. Teen jod kaafi hain, chahe plot mein 10 rows hon ya 20000.

**Kyun ye example?** isse dikhta hai ki ek badlaav sirf teen totals ko chhuta hai.

### Brute force

Kyaari set karo aur totals zero karke `first_count` dobara chalao. Har badlaav `rows * 5` kyaariyan dekhta hai, sabse bade plot mein 100000, aur kul 3000000000.

### Optimal

Function ko pehli row ka address milta hai aur compiler jaanta hai ki har row 5 integers ki hai, isliye `plot[r][c]` kyaari dhoondh leta hai. `replant` mein likhne se pehle `diff = v - plot[r][c]` lo, phir `v` rakho aur `diff` ko `row_total[r]`, `col_total[c]` aur `*all` mein jodo. Kul kaam ek ginti aur phir har badlaav par constant.

## Code likho

Input padho, `replant` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows + q) hai aur extra space O(rows) hai.

Aam galti: pehle nayi value likhna aur phir `plot[r][c]` ghatana, jisse fark 0 aata hai. Doosri galti parameter ko `int **` likhna hai.

**Columns ki ginti pointer ke type mein likho, aur totals ko fark se update karo.**
