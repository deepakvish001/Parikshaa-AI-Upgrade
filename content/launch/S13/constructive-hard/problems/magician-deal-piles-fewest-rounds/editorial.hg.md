## Samasya

**`p` spots par deal karke deck ko sabse kam rounds me kram me lagao.**

```text
Input     Output
4 2       2
3 1 2 4   1 2 2 1
          1 1 1 1
```

Ek round me barabar spots kram ulta kar dete hain, isliye 1, 2 aur 4 ko teen alag spots chahiye, par do hi hain. Do rounds me pile ke andar ka kram wapas aa jaata hai, aur groups {1, 2} aur {3, 4} kaafi hain.

## Samasya samjho

- Deal karne se har pile palat jaati hai, kyunki naya card upar jaata hai.
- Alag rounds ke spots saath me chune jaate hain, isliye unhe har card ka ek code samjho.
- Deck pehle se sahi ho to jawab `0` hai.

> **Note:** `k` rounds me ho jaana ye nahi kehta ki `k + 1` me bhi hoga. Bahut cards wali ulti deck ko ek round chahiye, par do me shayad na ho.

## Hal tak pahuncho

### Example 1: do spots par chhe cards

Deck 3, 2, 1, 6, 5, 4 hai. Ek round ke liye 1, 2, 3 neeche se upar pade hain, to unka code ek ho sakta hai, aur 4, 5, 6 ka bhi. Do groups do spots par aa jaate hain: 1, 1, 1, 2, 2, 2 deal karo. Do rounds ke liye paanch groups hote aur codes sirf chaar.

**Kyun ye example?** Yahan zyada rounds aur bure hain.

### Brute force

Saari decks aur saare deals me search sirf paanch ya chhe cards tak chalta hai: har deck ke `p^n` deals hain.

### Optimal

`k` tay karo. Aakhri round ke baad do cards ka kram dekho: aakhri wo round jisme unke spots alag hain faisla karta hai, aur har baad ka round use palatta hai. Isliye digit tab ulta karo jab baad me odd rounds bache hon; tab codes, jinme aakhri round sabse bada digit hai, 1 se `n` tak ghatne nahi chahiye. Barabar codes `k` baar palatte hain. Isliye `v` aur `v + 1` ko alag codes tabhi chahiye jab unka pehla kram `k` ki parity ke liye galat ho. Ye groups gino, aur pehla `k` lo jisme `p^k` kam se kam utna ho.

## Code likho

Input padho, `dealPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:magician-deal-piles-fewest-rou-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: piles ko queue ki tarah maanna, aur bhoolna ki har round unhe palatta hai.

**Ek round ek digit hai, aur ek palatna ek flip.**
