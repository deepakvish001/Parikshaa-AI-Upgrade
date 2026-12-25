## Samasya

**Queue ke wo stretches gino jinki class ginti `p : q : r` ratio me ho.**

```text
Input     Output
5 1 1 1   2
SAGAS
```

Har class ka ek chahiye, to pehle teen log aur aakhri teen log chalte hain. Poori line me 2 S, 2 A aur sirf 1 G hai, to wo nahi chalti.

## Samasya samjho

- `queue` aage se peeche padhi jaati hai.
- Group ka koi bhi positive size chalega, bas ratio sahi ho.
- Alag jagah wale do stretches do baar gine jaate hain.

> **Note:** Fair stretch ka size tay nahi hai, to ek sliding window kaafi nahi.

## Hal tak pahuncho

### Example 1: double size ka group

Quota 1 : 1 : 1 aur line SAGGSA lo. SAG fair hai, GSA fair hai, aur poori line, har class ke do ke saath, bhi fair hai. Kul 3.

**Kyun ye example?** Teesre stretch me `t = 2` hai, jise length 3 ki window chhod deti.

### Brute force

Running counts ke saath har start aur end try karo. 100000 logon par ye karib 5 billion stretches hain.

### Optimal

Maano stretch ki ginti `S`, `A`, `G` hai. Wo tabhi fair hai jab `q·S = p·A` aur `r·S = p·G` ho: tab `S`, 0 se upar hota hai aur baaki dono usse tay hote hain. Har ginti prefix counts ka difference hai. To prefixes ki `x = q·S − p·A` aur `y = r·S − p·G` dono siron par same honi chahiye. String par chalo, `(x, y)` ko ek long me pack karo, same key wale pehle ke prefixes ki ginti jodo, phir ise record karo. `y` ka size 10^7 ke andar rehta hai, to `x · 4·10^7 + y` kabhi takraata nahi.

## Code likho

Input padho, `quotaStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:queue-stretches-in-class-ratio-run]]

Time complexity O(n) on average hai aur extra space O(n) hai.

Aam galti: chhota packing factor. Tab alag states ki key same ho jaati hai aur extra stretches gin lete ho.

**Teen counts ka ratio do equations hai, to do differences rakho.**
