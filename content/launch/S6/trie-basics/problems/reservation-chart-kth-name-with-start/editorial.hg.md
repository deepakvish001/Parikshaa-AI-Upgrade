## Samasya

**Har ask par diye start wale naamon me dictionary order ka k-wa passenger naam print karo.**

```text
Input          Output
8              rani
add ravi       ravi
add rani       ravindra
add ravindra   -
add ravi
ask ra 1
ask ra 3
ask ravi 3
ask s 1
```

Chaar add ke baad `ra` wale naam `rani`, `ravi`, `ravi`, `ravindra` hain, to 1st `rani` aur 3rd `ravi` hai.

## Samasya samjho

- Dobara aaya naam order me kai jagah leta hai.
- Naam apne se shuru hone wale har lambe naam se pehle aata hai.
- Jawab sirf ask se pehle add hue naamon se banta hai.

> **Note:** Trie me dictionary order: pehle node par khatam hone wala naam, phir `a` se `z` tak branches.

## Hal tak pahuncho

### Example 1: ek chhota naam aur uske aas-paas lambe naam

`dev`, `devi`, `dev` aur `deep` add karo, phir `de 4` poochho. Node `de` par koi naam khatam nahi. Branch `e` me `deep` ka 1 passenger hai, use chhodo, 3 bache. Branch `v` me 3 passengers hain. `dev` par 2 naam khatam hote hain, unhe paar karke 1 bacha, yaani `devi`.

**Kyun ye example?** Ek branch poori chhooti hai aur kuch naam raaste ke beech me khatam hote hain.

### Brute force

Har ask par milte naam chuno aur sort karo. 20000 naam aur 20000 ask par ye karodon steps hain.

### Optimal

Har node rakhta hai ki kitne passengers us se guzarte hain aur kitne wahin khatam. `p` ke node tak chalo; na ho ya `k` se kam hon to `-`. Warna jab tak `k` yahan khatam walon se bada hai, use ghatao aur pehle aise child me jao jiska count `k` ya zyada ho, pehle walon ke counts ghatate hue.

## Code likho

Input padho, `chartNames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reservation-chart-kth-name-wit-run]]

Time complexity O(total letters · 26) hai aur extra space O(total letters) hai.

Aam galti: node par khatam naam se pehle children me chale jaana.

**Trie ke counts se seedha k-we word par pahunch sakte ho.**
