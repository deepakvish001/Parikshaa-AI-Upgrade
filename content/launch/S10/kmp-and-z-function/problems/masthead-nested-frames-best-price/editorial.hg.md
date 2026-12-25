## Samasya

**Bina overlap wale nested frames chuno, jo poore masthead par khatam hon, taaki total price sabse bada ho.**

```text
Input            Output
abacaba          19
5 0 4 0 0 0 10
```

`abacaba` me poore word ke borders `aba` aur `a` hain. Dono kaafi chhote hain, aur `a`, `aba` ka bhi border hai, to teeno lekar 19 milta hai.

## Samasya samjho

- Har chuni hui opening agli wali ka border hai.
- Niyam `2 · Li ≤ L(i+1)` overlap rokta hai.
- Price negative ho sakta hai, to koi lambai chhodi ja sakti hai.

> **Note:** Border ka border bhi border hota hai, to lambai `L` ke neeche ke saare candidates ek hi chain par hain.

## Hal tak pahuncho

### Example 1: barabar letters

`aaaa` lo, prices 2, -5, 9, 1. Lambai 4 ke liye sirf 1 aur 2 allowed hain. Lambai 1 se 2 milta hai, aur lambai 2 se -5 + 2 = -3. To 4 ka best total 1 + 2 = 3 hai. Lambai 3 ki keemat 11 hai, par wo overlap karti hai.

**Kyun ye example?** Sabse keemti border mana hai, aur sabse lamba allowed border best nahi hai.

### Brute force

Har lambai ke liye har chhoti opening ko ant se milao. Ye cubic hai, aur har lambai ke liye chain par chalna bhi barabar letters par quadratic hai.

### Optimal

`dp[L]` wo best total hai jisme sabse bada frame `L` ho. `best[L] = max(dp[L], best[pi[L]])` rakho, yaani `L` aur uske saare borders me best. Tab `dp[L] = v[L] + best[j]`, jahan `j`, `L` ka sabse lamba border hai jisme `2j ≤ L` ho, aur `best[0] = 0`. `j` ek doosre matching pointer se nikaalo: naye letter se use aam pointer ki tarah badhao, phir `2j > L` rahne tak fall back karo. Wo har letter par zyada se zyada ek badhta hai, to kul kaam `O(n)` hai.

## Code likho

Input padho, `bestPrice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:masthead-nested-frames-best-pr-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: seedha `pi[L]` lena, jo overlap kar sakta hai, ya chain ke har border ko zabardasti lena. Total ke liye 64 bits chahiye.

**Border ki lambai par limit ho to ek aur matching pointer rakho.**
