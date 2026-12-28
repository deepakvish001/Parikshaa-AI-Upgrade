## Samasya

**Udhaar ki ginti se har person aur tool ke liye numbers ki ek row seekho, ek taraf ko fixed rakh kar doosri ko exact solve karte hue.**

```text
Input           Output
1               3.681808
2 2 1 2 1 1 1   0.600000
0 0 2           0.500000
1 1 1           0.772532
1               0.537634
1
```

Person 0 ka udhaar liye tool par bharosa 3 hai aur doosre par 1, jisse 5p = 3 banta hai; phir tools nayi values 0.6 aur 0.5 se solve hote hain.

## Samasya samjho

- `times` bharosa badalta hai, wish kabhi nahi, wo sirf 0 ya 1 hai.
- Bina udhaar wale pairs bhi loss mein hain, bharosa 1 ke saath.
- $\lambda$ har row mein ek hi baar judta hai, chahe kitne bhi udhaar hon.

> **Note:** Poora problem convex nahi hai, lekin har half convex hai, isliye loss ek half se doosre half mein kabhi badh nahi sakta.

## Hal tak pahuncho

### Example 1: ek tool aur

Ek person, tools ke $q$ = 1 aur 2, sirf doosra ek baar udhaar liya, alpha 1, lambda 1. Left side 1 + 4 + 1 = 6 plus extra 1 · 4 = 10 hai. Right side 2 · 2 = 4 hai. To p = 0.4, aur guesses 0.4 aur 0.8 hain.

**Kyun ye example?** Isme saanjha 5, penalty aur extra bharosa teen alag hisson mein dikhte hain.

### Brute force

Har person ke liye saare tools par sum lo. 3000 log, 2000 tools aur har ek ke 36 products, yaani ek half mein 200 million se zyada steps.

### Optimal

$c = 1 + \alpha r$ likho. 1 wala hissa sabke liye wahi $Q^\top Q$ hai, ek baar nikalo. Loans ko person ke hisaab se sort karo, aur har person ke liye sirf udhaar liye tools ka extra hissa jodo aur solve karo. Loss mein bhi yahi idea hai: saare guesses ke squares ka sum $(P^\top P) \odot (Q^\top Q)$ ka sum hai, phir sirf udhaar wale pairs theek karo.

## Code likho

Input padho, `learn_from_loans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sweeps * (m f^2 + (people + tools) f^3)) hai aur extra space O(m + (people + tools) f) hai.

Aam galti: Bina udhaar wale pairs chhod dena. Tab har jagah guess 1 lagbhag perfect hai aur kuch seekha nahi jaata.

**Jo sabke liye barabar hai use ek hi baar nikalo.**
