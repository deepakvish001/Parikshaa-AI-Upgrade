## Samasya

**Wo tareeke gino jinme blocks har toli ko ek baar aur kram se lete hain.**

```text
Input    Output
*a*a     2
banana
```

`banana` me aakhri block `a` aakhri letter leta hai. Doosra `a` block jagah 2 ya 4 par ho sakta hai, aur stars khaali jagah bharte hain. Jagah 6 li ja chuki hai, to 2 tareeke hain.

## Samasya samjho

- Tareeka ye hai ki har block me kya hai.
- Star block khaali ho sakta hai.
- Jawab modulo `1000000007` liya jaata hai.

> **Note:** Paas-paas stars se bahut tareeke bante hain, kyunki unke beech ka kaat kahin bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: stars ki jodi

Blocks `*?` aur juloos `xy` lo. `?` ko aakhri toli `y` rakhni hogi, aur star `x`, to 1 tareeka. `**?` me do stars `x` baantte hain, to 2 tareeke.

**Kyun ye example?** Khaali reh sakne wala block jodne se ginti badalti hai, chahe text wahi ho.

### Brute force

Har star ki har lambaai aazmao aur match gino. Aath stars aur 1000 tolion par hi cases bahut zyada ho jaate hain.

### Optimal

`row[j]` rakho: ab tak padhe blocks theek pehli `j` toliyan kitne tareekon se lete hain. Letter ya `?` fit hone par `row[j-1]` ko `j` par le jaata hai. Star kisi bhi pehli jagah se le sakta hai, to nayi row purani ka running sum hai. Har block par ek pass.

## Code likho

Input padho, `countSplits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:procession-rule-count-splits-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: sirf haan ya na rakhna, ya current cell jodne se pehle sum likh dena.

**Jab choice har pehle cell tak jaati ho, to running sum saath rakho.**
