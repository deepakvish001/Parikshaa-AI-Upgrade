## Samasya

**Saare hook beads me se alag hanging shapes gino, aur wo beads jinki shape unique hai.**

```text
Input     Output
4         2 0
1 2 2 1
1 2
2 3
3 4
```

Line 1-2-2-1 dono taraf se same padhi jaati hai, to dono sire ek look dete hain aur dono beech wale beads doosra.

## Samasya samjho

- Children ka koi order nahi hota.
- Colour har level par matter karta hai.
- Do beads ek look tab dete hain jab colour bachane wala koi renaming ek ko doosre par le jaaye.

> **Note:** Sawaal un beads ke groups ka hai jo tree me same role nibhate hain.

## Hal tak pahuncho

### Example 1: ek chhoti line

Colour 1 ke teen beads ki line lo. Beech bead 2 hai. Uske dono children leaves hain jinka part number same hai, aur dono ka parent same look wala hai, to dono ka look ek hai. Bead 2 ka apna look hai. Jawab 2 looks aur 1 akela bead.

**Kyun ye example?** Isse dikhta hai ki ek hi parent ke neeche barabar hisse ek hi look hote hain.

### Brute force

Har bead se pendant latkao aur poori shapes compare karo. Ye quadratic hai, 50000 beads ke liye bahut slow.

### Optimal

Har renaming tree ke centre ko apni jagah rakhta hai, jo leaves chheelne se milta hai. Do centres hon to unke beech wale taar par ek extra point rakho, taaki root ek rahe. Neeche se upar, har hisse ko uske colour aur children ke sorted numbers se number do, to same number matlab same shape. Upar se neeche, bead ka final number parent ke final number aur apne part number se banta hai. Do beads tabhi match karte hain jab centre se unke poore raaste match karein, aur tab raaste se latke hisse aapas me badle ja sakte hain. Gino ki har final number kitni baar aaya.

## Code likho

Input padho, `hookDesigns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pendant-hook-bead-designs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bead 1 par root karna, do me se sirf ek centre lena, ya raaste ke bina sirf subtree shapes compare karna.

**Tree ko centre par root karo to symmetry chhote numbers ki tulna ban jaati hai.**
