## Samasya

**Aise dabbe chuno ki alag strengths d se zyada door hon aur total sabse bada ho.**

```text
Input       Output
5 2         15
3 4 4 6 7
```

Strengths 4, 4 aur 7 milakar 15 dete hain. 6, 4 ke saath nahi aa sakta, aur 3 aur 6 sirf 9 dete hain.

## Samasya samjho

- `s[i]` ek dabbe ki strength hai.
- Barabar strengths kabhi nahi takraati.
- Alag strengths ka fark `d` se zyada hona chahiye.

> **Note:** Kisi strength ka ek dabba lo to saare le sakte ho, kyunki wo koi nayi takkar nahi laate.

## Hal tak pahuncho

### Example 1: ek gap jo d se bada hona chahiye

Strengths 2, 2, 5, 6 aur d = 2 lo. Value 2 ka total 4, value 5 ka 5 aur value 6 ka 6 hai. 2 aur 5 ka fark 3 hai, to 9. 2 aur 6 se 10. 5 aur 6 takraate hain. Jawab 10.

**Kyun ye example?** Isse dikhta hai ki faisla dabbon par nahi, values par hota hai.

### Brute force

Dabbon ka har set try karo aur har jodi check karo. 100000 dabbon ke sets bahut zyada hain.

### Optimal

Har strength ke dabbe `total[v]` me jodo. Phir strengths 1 se upar chalo. Ya `v` chhodo aur `best[v - 1]` rakho, ya lo, tab aakhri allowed strength `v - d - 1` hai. Isliye `best[v] = max(best[v-1], total[v] + best[v-d-1])`.

## Code likho

Input padho, `strongestBlend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-jars-strength-clash-run]]

Time complexity O(n + M), M is the largest strength hai aur extra space O(M) hai.

Aam galti: `best[v - d]` lagana, jisse theek `d` door wali strengths saath aa jaati hain.

**Dabbon ko har value ke total me badlo, phir value-value tay karo.**
