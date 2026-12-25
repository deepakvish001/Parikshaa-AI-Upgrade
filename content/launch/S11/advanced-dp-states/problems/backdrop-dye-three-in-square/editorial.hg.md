## Samasya

**Patli grid ke dyeings gino jisme side padosi alag hon aur kisi chhote block me chaar dyes na dikhein.**

```text
Input   Output
2 2 3   18
```

Teen dyes me block rule kuch nahi badalta, to chaar squares ka har sahi dyeing gina jaata hai.

## Samasya samjho

- `h` zyada se zyada 6 hai, par `k` ek billion tak ho sakta hai.
- Sirf `2 × 2` squares ke blocks par limit hai.
- Jawab modulo `1000000007` lena hai.

> **Note:** Dye numbers wala seedha profile `k^h` states maangta.

## Hal tak pahuncho

### Example 1: block ke andar naya square

Upar aur left wale squares red aur blue hon, aur diagonal wala green. Naya square red ya blue nahi ho sakta, aur chautha dye mana hai, to sirf green bachta hai. Upar aur left dono red hon to naya square red chhodkar koi bhi, yaani `k − 1` tareeke.

**Kyun ye example?** Choices ki ginti is par depend karti hai ki kaun se cells barabar hain, unke naam par nahi.

### Brute force

Har square par saare `k` dyes try karo aur rules check karo.

### Optimal

Dye ke naam badalne se rules wahi rehte hain, to same barabari pattern wali do boundaries ke completions barabar hote hain. Cell by cell, column by column bharo. Aakhri `h` cells aur wo ek diagonal cell rakho jo block rule ko chahiye. Unke dyes ko pehli baar dikhne ke kram me number do. Naya cell state ke `m` dyes me se ek le, weight 1, ya state ke bahar ka dye, weight `k − m`. Patterns sirf kuch hazaar hote hain.

## Code likho

Input padho, `paintBackdrops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:backdrop-dye-three-in-square-run]]

Time complexity O(w · h · S · h), S is a few thousand patterns hai aur extra space O(S) hai.

Aam galti: Diagonal cell chhod dena, ya naye dye ko `k` tareeke dena.

**Jab rang ke naam maayne na rakhein, to sirf barabar cells yaad rakho.**
