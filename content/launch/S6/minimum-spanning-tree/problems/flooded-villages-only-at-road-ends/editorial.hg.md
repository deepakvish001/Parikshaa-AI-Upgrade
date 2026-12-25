## Samasya

**Sabse sasta juda plan batao jisme kisi doobe gaon ki do sadkein na hon.**

```text
Input     Output
4 5       14
0 1 0 0
1 2 2
2 3 2
1 3 9
3 4 4
2 4 1
```

Gaon 2 sirf ek sadak le sakta hai. Gaon 1, 3, 4 kharche 4 aur 9 se judte hain, aur gaon 2 apni 1 wali sadak se latakta hai. Total 14.

## Samasya samjho

- Dooba gaon raaste ka aakhri sira ho sakta hai, beech ka stop kabhi nahi.
- Do se zyada gaon hon to do doobe gaon ke beech wali sadak kabhi kaam nahi aati.
- Koi sookha group ya dooba gaon bahar reh jaaye to `-1` print karo.

> **Note:** Theek do gaon hon, dono doobe, to unke beech ek sadak sahi plan hai.

## Hal tak pahuncho

### Example 1: bahut sasti sadkon wala dooba gaon

Sookhe gaon 1, 2, 3 aur dooba gaon 4 lo, sadkein 1-2 kharcha 5, 2-3 kharcha 6, aur 4-1, 4-2, 4-3 ke 1, 2, 3. Saada sabse sasta plan gaon 4 ki teeno sadkein lekar 6 ka banta hai, jo allowed nahi. Hamara plan 5 + 6 + 1 = 12.

**Kyun ye example?** Sasti sadkein dooba gaon paar karne ko lalchati hain.

### Brute force

`n - 1` sadkon ka har set try karke check karo. Sirf bahut chhote input ke liye chalta hai.

### Optimal

Do sookhe gaon ke beech ka raasta kabhi doobe gaon se nahi guzarta. Isliye sookhe gaon sirf sookhi sadkon se judne chahiye: un par normal saste-pehle greedy chalao. Har dooba gaon leaf hai, to theek ek sadak sookhe gaon tak leta hai, aur uski choice doosron par asar nahi karti. Sabse sasti lo. Sookha gaon hi na ho to sirf `n = 1` ya `n = 2` chal sakta hai.

## Code likho

Input padho, `floodPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flooded-villages-only-at-road-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: dooba gaon doosre doobe gaon se latkana, ya do-gaon wala case bhoolna.

**Restricted nodes leaf hote hain: pehle baaki solve karo, phir unhe ek-ek karke jodo.**
