## Samasya

**Un sookhe patches ko gino jo map ke kinare ko kabhi nahi chhoote, aur sabse bade ka size batao.**

```text
Input   Output
4 5     1 3
#####
#..#.
#.##.
#####
```

Teen cells wala patch paani ke andar hai, isliye use naav chahiye. Aakhri column ke do cells tak bahar se pahunch sakte hain.

## Samasya samjho

- Sookhe cells sirf judi hui side se jude hain, kone se nahi.
- Kinare par ek cell bhi ho to poora patch bach jata hai.
- Kuch bhi marooned na ho to jawab `0 0` hai.

> **Note:** Ye gun poore patch ka hai, ek cell ka nahi. Isliye faisla karne se pehle poora patch dekh lo.

## Hal tak pahuncho

### Example 1: paani ki deewaron ke andar ek kamra

3 by 4 ka map lo jiski rows `####`, `#..#`, `####` hain. Row 1, column 1 ke cell se shuru karo. Uska right padosi sookha hai, wo jud jata hai. Dono me se koi cell pehli ya aakhri row ya column me nahi, to ye size 2 ka ek marooned patch hai.

**Kyun ye example?** Ye sabse chhota map hai jisme patch me ek se zyada cells hain aur phir bhi bahar ka raasta nahi.

### Brute force

Har sookhe cell se naya spread shuru karo aur har baar poora patch chalo. Jawab sahi aata hai, par 90000 cells ka ek patch 90000 baar chala jata hai, yani billions of steps.

### Optimal

Visited mark rakho. Har na dekhe hue sookhe cell se stack ya queue se sookhe padosiyon me failo. Saath me cells gino, aur koi cell kinare par ho to flag lagao. Patch khatam hone par flag na laga ho to ginti me ek jodo aur sabse bada size update karo. Har cell ek hi baar aata hai. Recursion ke bajay stack behtar hai, kyunki patch me 90000 cells ho sakte hain.

## Code likho

Input padho, `maroonedPatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flood-map-marooned-dry-patches-run]]

Time complexity O(r·c) hai aur extra space O(r·c) hai.

Aam galti: kinare ka cell milte hi spread rok dena. Baaki patch unvisited rehta hai aur baad me naya marooned patch gin liya jata hai.

**Pehle poora component dekho, phir faisla karo.**
