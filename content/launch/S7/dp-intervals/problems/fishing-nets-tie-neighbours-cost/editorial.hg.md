## Samasya

**Jaalon ki line ko sirf padosi jodkar ek banane ka sabse kam total kaam nikaalo.**

```text
Input   Output
3       12
4 1 3
```

Jaal 4, 1, 3 hain. 1 aur 3 jodne ka kaam 4, phir 4 aur 4 ka 8, total 12. Pehle 4 aur 1 jodne par 5 aur phir 8, total 13.

## Samasya samjho

- Sirf padosi bandh sakte hain, isliye haath ka har jaal ek lagatar block se bana hai.
- Gaanth ka kaam uske neeche ka poora vazan hai.
- Bhaari jaal ko der se jodna achha hai.

> **Note:** Jaalon ka kram kabhi nahi badalta.

## Hal tak pahuncho

### Example 1: jahan sabse halka joda dhokha deta hai

3, 4, 3, 4 lo. Sabse halke jode sab 7 ke hain. Beech wala joda pehle jodo to 3, 7, 4, phir 10 aur 4 banta hai, kharch 7 + 10 + 14 = 31. Dono bahar wale jode jodne par 7 + 7 + 14 = 28.

**Kyun ye example?** Isse dikhta hai ki abhi sasta dikhne wala chunav baad me kharab shakal majboor kar sakta hai.

### Brute force

Agli gaanth ke liye har padosi joda baar baar aazmaao. Ye factorial jitne kram hain, 300 jaalon ke liye bahut zyada.

### Optimal

`i` se `j` wale block ki aakhri gaanth dekho. Wo block `i..k` aur `k+1..j` ko jodti hai, aur uska kharch `i..j` ka poora vazan hai, jo har `k` ke liye wahi hai. To `dp[i][j]` sabse chhota `dp[i][k] + dp[k+1][j]` plus wo total hai. Blocks ko length ke kram me bharo, total ke liye prefix sum use karo. Ye karib 4.5 million koshishen hain.

## Code likho

Input padho, `netCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fishing-nets-tie-neighbours-co-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: hamesha sabse halka padosi joda bandhna, jaise heap wala sawal ho jisme koi bhi do jud sakte hain.

**Jab sirf padosi judte hain, aakhri jod tay karo aur dono taraf solve karo.**
