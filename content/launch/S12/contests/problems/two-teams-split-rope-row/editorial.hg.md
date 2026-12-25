## Samasya

**Rassiyon ke wo blocks gino jinme block aur baaki dono saare houses jodein.**

```text
Input   Output
3 4     3
1 2
2 3
1 2
2 3
```

Rassiyan 1-2, 2-3, 1-2, 2-3 hain. Do padosi rassiyon wale har block me dono tarah ki rassi hai, aur baaki me bhi, to teen blocks chalte hain.

## Samasya samjho

- Block rassi numbers `L` se `R` tak ki lagataar row hai.
- Doosri toli ke paas `L` se pehle aur `R` ke baad wali rassiyan ek saath hain.
- Jawab lagbhag 4.5 * 10^8 tak ho sakta hai.

> **Note:** Ek hi house ho to har toli khush hai, bina rassi ke bhi.

## Hal tak pahuncho

### Example 1: do baar wala triangle

Teen houses aur rassiyan 1-2, 2-3, 3-1, 1-2, 2-3, 3-1 lo. 1 rassi ka block fail hai. 2 alag rassiyon ka block teeno houses jodta hai aur baaki 4 rassiyan bhi. Aise 5 blocks hain.

**Kyun ye example?** Isse dikhta hai ki block aur baaki, dono ko kam se kam do rassiyan chahiye.

### Brute force

Har block ke liye dono toliyon ka naya union find banao. Ye rassiyon ki ginti me cubic hai.

### Optimal

Lamba block pehli toli ki madad karta hai aur doosri ka nuksaan. To har `L` ke liye achhe `R` `A(L)` se `B(L)` tak hain. Bada `L` block se ek rassi nikaalkar baaki ko deta hai, isliye `A` aur `B` kabhi left nahi jaate. `A` divide and conquer se nikaalo: beech wala `L` solve karo, phir left aur right half ko `R` ki chhoti range milti hai. Har step se pehle wahi rassiyan judi rakho jo subproblem ke har block me hain. `B` ke liye wo rassiyan jo har bache hisse me hain. Size wala union find, bina path compression ke, apne joins undo kar sakta hai.

## Code likho

Input padho, `countBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-teams-split-rope-row-run]]

Time complexity O((n + m) log m log n) hai aur extra space O(n + m) hai.

Aam galti: block se pehle aur baad wali rassiyon ko alag-alag check karna. Doosri toli ko dono saath chahiye ho sakti hain.

**Do monotone borders aur undo wala union find saare blocks ek saath gin dete hain.**
