## Samasya

**Wo patterns gino jinki saari jagah milkar ek akhand run rangti hain.**

```text
Input    Output
6        13
aabbab
```

`aabbab` me patterns `a`, `b` aur `ab` apni jagahon ke beech saaf beads chhodte hain. Baaki 13 alag patterns ek baar aate hain, to wo tidy hain.

## Samasya samjho

- Overlap karne wali aur chhoone wali, dono jagah koi saaf bead nahi chhodti.
- Jo pattern ek baar aata hai wo hamesha tidy hai.
- Alag patterns ek baar gine jaate hain, chahe unki kitni bhi jagah hon.

> **Note:** Random strand par lagbhag har substring tidy hai, karib 5 billion, to 64 bits use karo.

## Hal tak pahuncho

### Example 1: ek state jisme sirf lamba pattern tidy hai

`abaaba` lo. Patterns `ba` aur `aba` dono beads 3 aur 6 par khatam hote hain. Gap 3 hai. `aba` ki length 3 hai, to uski do jagah chhooti hain aur wo tidy hai. `ba` ki length 2 hai, aur bead 4 saaf rehta hai.

**Kyun ye example?** Dono patterns ek hi state me hain, to state sabse chhoti tidy length deta hai, haan ya na nahi.

### Brute force

Har dye daalo aur strand dekho. 5 billion substrings ke saath ye kabhi khatam nahi hoga.

### Optimal

Gap `g` wale do padosi ends koi saaf bead nahi chhodte theek tab jab `g` length se zyada na ho. To state apni lengths ko sabse bade gap se upar ginta hai. Ye gap paane ke liye har heavy path ke top par ends sort karo aur list me jodo. Neeche jaate hue wo ends delete karo jo heavy child me nahi hain. Har deletion zyada se zyada do gaps badalta hai, aur segment tree maximum deta hai. Har end kul `O(log n)` baar delete hota hai.

## Code likho

Input padho, `oneStain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-unbroken-dye-stain-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki neeche jaate hue gaps sirf badhte hain. Jab pehla ya aakhri end jaata hai, uska gap gaayab ho jaata hai.

**Sorted list se delete karna daalne se aasaan hai, isliye link tree me neeche chalo.**
