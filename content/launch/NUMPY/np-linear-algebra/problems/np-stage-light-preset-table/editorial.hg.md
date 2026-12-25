## Samasya

**Save kiye gaye presets mein kitne sach mein naye hain, aur table ka determinant kya hai?**

```text
Input   Output
2       2 6
2       1 0
2 1
0 3
2
1 2
2 4
```

Case 1 mein dono presets alag disha mein hain. Case 2 mein ek doosre ka multiple hai.

## Samasya samjho

- Koi row doosri rows se scaling aur jodne ke kisi bhi mix se ban sakti hai, sirf copy se nahi.
- Is ginti ko matrix ka rank kehte hain.
- Determinant 0 tabhi hota hai jab ginti `n` se kam ho.

> **Note:** sirf determinant se pata nahi chalta ki ginti `n` se kitni kam hai.

## Hal tak pahuncho

### Example 1: do presets se bana ek preset

Rows `[1, 0, 2]`, `[0, 1, 1]` aur `[2, 3, 7]` lo. Teesri row pehli ka 2 guna plus doosri ka 3 guna hai, kyunki `2·2 + 3·1 = 7`. To ginti 2 aur determinant 0, jabki koi do rows barabar nahi.

**Kyun ye example?** barabar ya double rows dhoondhne se ye chhoot jaata.

### Brute force

Exact fractions se row-reduce karo: jis column mein pivot mile, ginti badhti hai, aur determinant pivots ka product hai, har swap par sign ulta. Ye chalta hai par sab khud likhna padta hai.

### Optimal

`np.linalg.matrix_rank` singular values se ginti nikalta hai, rounding ke liye chhoti tolerance ke saath. `np.linalg.det` floating point mein kaam karta hai aur `18` ya `0` ki jagah `17.999999999` ya `1e-15` de sakta hai, isliye int banane se pehle `np.rint` se round karo.

## Code likho

Input padho, `preset_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n³) per case hai aur extra space O(n²) hai.

Aam galti: `int(np.linalg.det(M))` likhna, jo zero ki taraf kaatta hai aur ek kam kar deta hai.

**Linear algebra ke floats ko round karo, kabhi kaato mat.**
