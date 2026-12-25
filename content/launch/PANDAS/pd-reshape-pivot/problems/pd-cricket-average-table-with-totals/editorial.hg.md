## Samasya

**Sahi aakhri row aur column wali player aur ground ki average runs table kaise banate hain?**

```text
Input          Output
1              player fort lake Total
4              ravi - 20.00 20.00
ravi lake 10   sana 50.00 40.00 45.00
ravi lake 30   Total 50.00 26.67 32.50
sana fort 50
sana lake 40
```

Ravi ki lake par do innings hain aur Sana ki ek, isliye lake ka total teen innings ka average hai, 26.67.

## Samasya samjho

- Cell ek player ki ek ground wali innings ka average hai.
- Total bhi average hai, us line ki saari innings par.

> **Note:** jab ginti alag ho to average ka average alag, galat number deta hai.

## Hal tak pahuncho

### Example 1: ek asantulit player

Ek player canal ground par `0`, `0`, `0` banata hai aur fort par `80`. Cells 0 aur 80 hain. Un dono ka average 40 hai. Par player ne chaar innings mein 80 runs banaye, to asli average 20 hai. Pivot table ka margin 20 deta hai kyunki wo chaaron rows par wapas jaata hai.

**Kyun ye example?** dono tareeke tabhi door hote hain jab ek cell mein doosre se zyada innings hon.

### Brute force

Har cell, har player, har ground aur poore season ke runs ki list rakho, phir har list ka average lo. Sahi hai aur saaf dikhata hai ki total innings se banta hai, cells se nahi.

### Optimal

`aggfunc="mean"` wali `pivot_table` innings ko player aur ground se group karti hai. `margins=True` se wo unhe sirf player se, sirf ground se aur sabko ek saath bhi group karti hai, aur wo means aakhri column aur row mein `margins_name` ke naam se rakhti hai. Bina innings wale cells `NaN` rehte hain.

## Code likho

Input padho, `average_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: totals `table.mean()` se banana, jo ek innings wale cell ko pachaas wale jaisa maanta hai.

**Average ka total hamesha kacchi rows se aana chahiye.**
