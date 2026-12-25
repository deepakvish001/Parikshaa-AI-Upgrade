## Samasya

**Link lambaiyon ki wo sequences gino jinka jod `L` ho aur koi lambai lagataar `c` se zyada baar na aaye.**

```text
Input   Output
3 2 2   2
1 2
```

Teen sequences ka jod 3 hai. Sirf 1+1+1 me 2 se lambi run hai, to ginti 2 hai.

## Samasya samjho

- Kram matlab rakhta hai, to 1+2 aur 2+1 do chains hain.
- Rule sirf aas-paas judi links ke baare me hai.
- Ginti `998244353` se modulo leni hai.

> **Note:** Har chain ko sabse lambi runs me kaato; padosi runs ki lambai alag hoti hai.

## Hal tak pahuncho

### Example 1: ek tarah, c barabar 2

Sirf link 1 aur c = 2 ho to lambai 1 aur 2 ki chains hi sahi hain. Uska term (x − x^3)/(1 − x^3) hai, aur 1/(1 − term) banta hai 1 + x + x^2.

**Kyun ye example?** Isse dikhta hai ki fraction sach me lambi runs kaat deta hai, wapas jude saare terms ke saath.

### Brute force

Lambai, aakhri link aur run ki lambai se gino. Ye lagbhag L guna d guna c states hain.

### Optimal

Ek tarah ki allowed runs `r` maano, `y + ... + y^c`. Agar us tarah ki har run ko weight `r / (1 + r)` mile, to in weights ko azaadi se jodna theek wahi chains ginta hai jinki padosi runs alag hain. Ye weight `(y − y^(c+1)) / (1 − y^(c+1))` hai. Iski powers `a · (c+1)` ki doori par hain, to saari tarah milakar `g` me lagbhag L log L jod lagte hain. Jawab `1 / (1 − g)` me `x^L` ka coefficient hai. Newton doubling se nikalo: naya = purana · (2 − f · purana), products NTT se.

## Code likho

Input padho, `countChains` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chains-without-long-equal-runs-run]]

Time complexity O(L log L) hai aur extra space O(L) hai.

Aam galti: lambi run ko sirf ek baar ghatana, ya quadratic recurrence lagana.

**Padosi runs wale rules ek substitution ke baad free terms ban jaate hain.**
