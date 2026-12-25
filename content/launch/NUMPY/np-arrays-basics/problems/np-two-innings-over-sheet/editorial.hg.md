## Samasya

**Alag length ki do ball dar ball lists se over dar over runs ki ek table kaise banayein?**

```text
Input             Output
1                 2
8 6 1             7 2
1 0 4 0 0 2 6 1   7 0
0 0 1 1 0 0       7 2
                  7 0
```

A ne do overs shuru kiye aur B ne sirf ek, isliye sheet mein 2 rows hain aur B ki doosri row 0 hai.

## Samasya samjho

- Over `i + 1` mein balls `6i` se `6i + 5` tak hain.
- Overs ki ginti lambi innings se tay hoti hai.

> **Note:** over ka hissa bhi over hai, isliye upar round karo.

## Hal tak pahuncho

### Example 1: chhota chase

A ke 1 run wali 7 balls hon aur B ki balls 2 aur 3. Lambi 7 hai, to dono 12 tak bhari jaati hain. 6 ki rows mein A ke sums 6 aur 1, B ke 5 aur 0. Columns ki tarah stack karne par `6 5` aur `1 0`. `p = 1` par `first` `6 5` hai aur `rest` `1 0`.

**Kyun ye example?** ismein aadha over hai aur dono innings alag length ki hain.

### Brute force

Overs par loop chalao, har team ki 6 balls slice karo, jodo, aur sahi total mein daalo. Ye O(x + y) aur sahi hai, par har sum ek alag Python step hai.

### Optimal

Lambi length ko `(m + 5) // 6 * 6` se 6 ke multiple tak upar le jao. Har team ke saath kam pad rahi length ke `np.zeros` jodo, phir `reshape(-1, 6)` har row mein ek over rakhta hai, aur `sum(axis=1)` har over ke runs deta hai. `np.stack(..., axis=1)` dono results ko do columns banata hai. `np.split(sheet, [p])` row `p` se pehle kaatta hai; rows kam hon to doosra tukda khaali hota hai aur uska sum `0 0`.

## Code likho

Input padho, `over_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(x + y) hai aur extra space O(x + y) hai.

Aam galti: do rows mein stack karke phir `reshape(-1, 2)` lagana. Shape sahi hota hai, par numbers galat jagah hote hain.

**Bharo, modo, jodo, phir stack karo.**
