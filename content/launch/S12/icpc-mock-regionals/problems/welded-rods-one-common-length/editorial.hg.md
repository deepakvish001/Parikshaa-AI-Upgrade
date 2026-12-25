## Samasya

**Ek lambai `L` chuno jisme weld aur finishing ka kharcha sabse kam ho.**

```text
Input   Output
3 3     17 6
4 6 9
```

`L = 6` par 5 mm weld lagta hai aur 4 pieces bante hain.

## Samasya samjho

- Lambai `a` wali rod `ceil(a / L)` pieces banti hai.
- Uski weld lambai `ceil(a / L)·L - a` hai.
- Sabse lambi rod se badi lambai kabhi usse behtar nahi hoti.

> **Note:** To poora kharcha `(L + c)·P(L) - S` hai, jahan `P(L)` pieces ki ginti aur `S` total lambai hai.

## Hal tak pahuncho

### Example 1: multiples se pieces ginna

Rods 5 aur 8 lo, `L = 3`. 0 se lambi: dono, 2. 3 se lambi: dono, 2. 6 se lambi: ek, 1. Sum 5 hai, aur sach me rods 2 aur 3 pieces deti hain.

**Kyun ye example?** Kisi rod par dobara gaye bina pieces gin liye.

### Brute force

Har `L` aur har rod par loop: 5·10^5 guna 10^5 steps.

### Optimal

Suffix sum se `longer[v]` banao, yaani `v` se lambi rods ki ginti. Rod apni lambai se chhote har multiple `0, L, 2L, …` ke liye ek piece deti hai, to `P(L) = longer[0] + longer[L] + longer[2L] + …`. Ek `L` me lagbhag `M / L` steps, aur saare milakar `M ln M`. Sabse kam kharcha rakho aur strictly chhota ho tabhi badlo.

## Code likho

Input padho, `bestLength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:welded-rods-one-common-length-run]]

Time complexity O(M log M + n), M is the largest length hai aur extra space O(M) hai.

Aam galti: sirf rod lambaiyan ya unke factors try karna, ya kharcha pehli baar badhte hi rukna. Kharcha kai baar upar-neeche hota hai.

**Bahut numbers par ceiling ka sum, multiples par ek walk hai.**
