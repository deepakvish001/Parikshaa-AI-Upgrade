## Samasya

**2 × n corridor ko bar aur L tiles se bharne ke tareeke gino.**

```text
Input   Output
5       24
```

5 columns tak ginti 1, 2, 5, 11, 24 badhti hai, aur aakhri wali print hoti hai.

## Samasya samjho

- Dono shapes har taraf ghoom sakti hain, to bar rakhne ke do aur L rakhne ke chaar tareeke hain.
- Tiles kis kram me lagi, isse farak nahi padta, sirf aakhri picture matter karti hai.
- Jawab ginti modulo `998244353` hai.

> **Note:** Ek tile agle column ka ek cell dhak kar chhod sakti hai. Wahi aadha bhara kinara simple do-term wale rule se chhoot jaata hai.

## Hal tak pahuncho

### Example 1: teen columns

3 columns ke 5 tareeke hain: teen khade bars; ek khada bar aur do lete bars, kisi bhi kram me; aur do pictures jo aapas me fasne wale do L tiles se banti hain.

**Kyun ye example?** Yahi do L wali pictures hain jo sirf bars se kabhi nahi banengi.

### Brute force

Pehle khaali cell par har possible tile rakho aur recurse karo. Pictures har column par do guna se zyada badhti hain, to 30 columns ke paas ye ruk jaata hai.

### Optimal

Left se bharo. `full[i]` theek `i` columns bharne ke tareeke hain, aur `half[i]` wo tareeke jahan column `i` ka sirf upar wala cell bhara hai aur pehle ke saare cells bhare hain. Aadha kinara ya to pichhle aadhe kinare par lete bar se banta hai, ya poore kinare par L se: `half[i] = half[i-1] + full[i-2]`. Poora kinara khade bar, do lete bars, ya kisi bhi row ka gap bharne wale L se banta hai: `full[i] = full[i-1] + full[i-2] + 2 * half[i-1]`.

## Code likho

Input padho, `countLayouts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-floor-tiling-wa-run]]

Time complexity O(n) hai aur extra space O(n), O(1) with a few variables hai.

Aam galti: factor 2 bhool jaana. Gap upar wali row me bhi ho sakta hai aur neeche wali me bhi.

**Tiling gino to state adhoore kinare ki shape hoti hai.**
