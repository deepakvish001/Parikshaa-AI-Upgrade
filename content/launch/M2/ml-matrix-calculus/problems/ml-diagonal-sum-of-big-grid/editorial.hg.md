## Samasya

**Paanch hisson wale product ke diagonal ka sum nikalo, aur `X` ki har entry ke liye uska slope, product ko kabhi rakhe bina.**

```text
Input        Output
1            -4.000000000
2 1 2        16.000000000 -8.000000000
1.00
2.00
1.00 3.00
1.00 0.00
2.00 -1.00
4.00 -1.00
```

Grid ka diagonal -8 aur 4 hai, jiska sum -4 hai; slopes 16 aur -8 batate hain ki `X` ki har entry use kis taraf hilati hai.

## Samasya samjho

- Jawab ko sirf diagonal chahiye: `m` times `m` mein se `m` numbers.
- `X` do baar aata hai, isliye har slope ke do hisse hain.
- Derivative ki shape `X` wali hai, aur har product ko isi se parakh sakte ho.

> **Note:** Matrix ko gole mein ghumana chalta hai, par do padosiyon ko aapas mein badalna nahi: $\text{tr}(ABC) = \text{tr}(CAB)$, jabki $\text{tr}(ACB)$ alag number hai.

## Hal tak pahuncho

### Example 1: ek row times ek column

P = (1, 2) ek row hai aur Q = (3, 4) ek column. PQ ek number hai, 11. QP grid hai, (3, 6) aur uske neeche (4, 8), jiska diagonal 3 + 8 = 11 hai.

**Kyun ye example?** Dono tarike wahi products 1·3 aur 2·4 jodte hain, par ek ko ek cell chahiye aur doosre ko chaar.

### Brute force

Definition se har diagonal entry nikalo, aur `X` ki har hili hui entry ke liye phir se. 60 by 60 entries par poora kaam 7200 baar dohraya jaata hai.

### Optimal

`C` ko aage lao aur S = CA nikalo, jo chhota hai. $S X B X^\top$ ka trace hai $S X B$ times `X`, entry by entry, ka sum. Slope ke liye pehle sirf aakhri `X` ko hilne do: table $S X B$ hai. Phir sirf pehle ko hilne do: trace ko transpose karne se $S^\top X B^\top$ milta hai. Dono jodo.

## Code likho

Input padho, `trace_and_slope` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n^2 + n^2 p + n p^2) hai aur extra space O(n^2 + n p) hai.

Aam galti: 2SXB likh dena. Uske liye S aur B dono symmetric hone chahiye, aur yahan kisi ne ye vaada nahi kiya.

**Gole ko tab tak ghumao jab tak chhota product aage na aaye, aur har `X` ko uska apna term do.**
