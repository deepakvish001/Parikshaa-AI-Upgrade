## Samasya

**Har grade mein kitni boriyan aur kilogram hain, aur har bar kitni oonchi hai?**

```text
Input      Output
1          1 1 1
3 2 10 3   5 15 30
5 15 30    1 1 1
10 20
```

Limits `10` aur `20` hain, to `5`, `15` aur `30` ko grade `0`, `1` aur `2` milta hai. Chart ke edges `0 10 20 30` hain; `30` aakhri edge par hai aur aakhri bar mein ginta hai.

## Samasya samjho

- Limit ke barabar weight us limit ko ginta hai.
- Har grade print hota hai, khaali bhi.

> **Note:** chart aur grades alag cheezein hain: dono ke edges alag hain aur sire wali value ka rule bhi alag.

## Hal tak pahuncho

### Example 1: limit par do barabar boriyan

Limits `4 9` aur weights `4 4 2` lo. Barabar values ke daayein daalne par grades `1 1 0` aate hain. Ginti `1 2 0` hai, aur har grade ka weight jodo to `2 8 0`. `w = 2`, `b = 2` par edges `0 2 4` hain: weight `2` aur dono `4` doosre bar mein, to heights `0 3`.

**Kyun ye example?** isme limit ke saath tie, dohraya grade aur khaali grade teeno dikhte hain.

### Brute force

Har bori ke liye gino ki kitni limits usse badi nahi, us grade mein jodo, aur har bar check karo. Seedha hai, par `n * (m + b)` Python steps lagte hain.

### Optimal

`np.searchsorted(limits, weights, side="right")` har weight ke liye batata hai ki kitni limits usse chhoti ya barabar hain. `np.bincount` har grade ginta hai, aur `weights=` ke saath kilogram jodta hai; `minlength=m + 1` khaali grades bachata hai. Weighted result float array hota hai, to use integers mein badlo. `np.arange(b + 1) * w` edges ke saath `np.histogram` chart ka rule waise hi maanta hai, band aakhri bar samet.

## Code likho

Input padho, `sack_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log m + n log b + m + b) hai aur extra space O(n + m + b) hai.

Aam galti: `totals[grade] += weights` likhna, jo dohraye grade par sirf ek bori jodta hai.

**Range `searchsorted` se dhoondo, phir jodne ka kaam `bincount` ko do.**
