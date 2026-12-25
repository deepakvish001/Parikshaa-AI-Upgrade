## Samasya

**Do log ke beech same letter ki sabse zyada jodiyan batao, bina cross kiye aur jagahen d tak door.**

```text
Input   Output
abcab   4
bcaba
1
```

Log abcab aur bcaba hain aur d = 1. Pehle log ki entries 2 se 5 bcab hain, aur doosre ki 1 se 4 bhi bcab. Har jodi ek jagah door hai, to 4 jodiyan.

## Samasya samjho

- Jodiyan dono log ka kram rakhti hain.
- Doori dono entries ki positions ke beech ki hai.
- `d = 0` par sirf barabar positions milaani hain.

> **Note:** Log me 50000 entries hain, isliye poori table namumkin hai, par d bahut chhota hai.

## Hal tak pahuncho

### Example 1: pehla jodidaar lene me khatra

Log `gk` aur `kg` lo, d = 1. Agar g doosre log ki jagah 2 wala jodidaar le, to uske baad k ke liye kuch nahi bachta. Agar g chhod do, to jagah 2 ka k jagah 1 ke k se judta hai. Dono tareeke 1 jodi dete hain. Lambe log me ek galat shuruaati choice kai jodiyan kho sakti hai, isliye table dono ko compare karti hai.

**Kyun ye example?** Isse dikhta hai ki har match ek choice hai, majboori nahi.

### Brute force

Doori wale niyam ke saath normal table bharo. Usme 2.5 billion cells hain.

### Optimal

Diagonal se bahut daayein wala cell koi naya match nahi le sakta, to wo patti ke kinare ke barabar hai. Isliye row `i` ke liye sirf columns `i-d` se `i+d` rakho. Patti me diagonal padosi pichhli row ke usi offset par hai, upar wala offset plus 1 par, aur baayein wala isi row ka pichhla cell. Har row ki shuruaat me left value `prev[0]` se aati hai. Jawab aakhri row ke offset `d` par hai.

## Code likho

Input padho, `closePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cutting-and-stitching-logs-clo-run]]

Time complexity O(n · d) hai aur extra space O(d) hai.

Aam galti: ye bhoolna ki patti har row me ek column khisakti hai, aur galat padosi padhna.

**Agar sirf diagonal ke paas ke cells kaam ke hain, to sirf patti rakho.**
