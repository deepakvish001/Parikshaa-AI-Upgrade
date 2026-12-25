## Samasya

**Ek chhoti sheet rakho jisme formulas apne jode hue cells ke saath badlein.**

```text
Input            Output
8                5
set A1 2         13
set B1 3         26
sum C1 2 A1 B1
get C1
set A1 10
get C1
sum D1 1 A1:C1
get D1
```

`C1` ka formula 5 deta hai, phir `A1` badalne ke baad 13. `D1` teen cells cover karta hai, jinme ek formula hai.

## Samasya samjho

- `set` number rakhta hai aur formula hata deta hai.
- `sum` ek rule rakhta hai; do baar cover hua cell do baar judta hai.
- `get` me ab tak ka har badlav dikhna chahiye.

> **Note:** Sheet me sirf 676 cells hain, aur formulas kabhi loop nahi banate.

## Hal tak pahuncho

### Example 1: formulas ki ek seedhi

Maano `A1` me 1 aur `A2` me 1 hai. `A3`, `A1` aur `A2` ko jodta hai, aur `A4`, `A3` aur `A2` ko. `A4` padhne ko `A3` chahiye, jise phir `A2` chahiye, to `A2` do baar poocha jaata hai.

**Kyun ye example?** Lambi seedhi me ye dobara poochna baar-baar double hota jaata hai.

### Brute force

Har badlav ke baad saare formulas tab tak dobara jodo jab tak koi value na badle. Lambi chain me har kadi ke liye ek pass lagta hai, to ek badlav par sainkdon passes ho sakte hain.

### Optimal

Har formula ke rectangles khol kar use (cell, count) pairs ki list banao; ye zyada se zyada 676 pairs hain. `set` list saaf karke number likhta hai. `get` depth-first chalta hai: bina list wala cell apna number deta hai, aur formula `count × value` ka jod. Isi ek read ke liye memo rakho, taaki har formula cell ek hi baar nikle. Agla read naye sire se hota hai, to kuch purana nahi reh sakta.

## Code likho

Ek `Sheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fee-sheet-live-sums-run]]

Time complexity O(k · n) for a formula, O(E) for a get hai aur extra space O(E), E is the number of stored references hai.

Aam galti: jod ko number bana kar save karna, ya badlav ke baad bhi memo rakhna.

**Rule rakho, jawab nahi, aur ek read me ek cell do baar mat nikaalo.**
