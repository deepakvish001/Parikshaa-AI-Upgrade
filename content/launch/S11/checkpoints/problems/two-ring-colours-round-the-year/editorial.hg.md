## Samasya

**Laal aur neeli wo colourings gino jinme kabhi bhi milne wale birds ke colours alag hon.**

```text
Input   Output
4 10    4
1 4
3 6
9 2
7 7
```

Birds 1, 2 aur 3 ek group hain aur bird 4 doosra, to jawab 2 guna 2 hai.

## Samasya samjho

- Stay dino ke circle par ek hissa hai.
- Ek shared din bhi do alag colours ke liye kaafi hai.
- `b < a` ho to stay naye saal ke paar jaata hai.

> **Note:** Ek din ke teen birds do colours se kabhi colour nahi ho sakte.

## Hal tak pahuncho

### Example 1: teen ka ring

9 din ke saal me stays 1 se 4, 4 se 7 aur 7 se 1 lo. Har pair milta hai, par kisi din teeno nahi. Ring par laal neela teesre bird par fail hota hai, to jawab 0.

**Kyun ye example?** Isse dikhta hai ki har din ke birds ginna kaafi nahi.

### Brute force

Saare pairs compare karo aur saari colourings try karo. Pairs hi 800 million hain.

### Optimal

Kisi din teen birds hon to 0 print karo. Warna naye saal ke paar wale har stay ko do tukdon me kaato aur saare tukde pehle din se sort karo. Naya tukda shuru hote waqt zyada se zyada ek purana tukda khula hota hai, aur wahi naya milna hai. To milne wale pairs zyada se zyada 2n hain. Unhe aise DSU me jodo jo root tak colour parity rakhta hai: ek hi group me barabar parity wala join contradiction hai. Aakhir ke har group ki 2 colourings hain, to jawab 2 ki power groups.

## Code likho

Input padho, `countRingings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-ring-colours-round-the-yea-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saal ke chaaron taraf wala odd ring bhool jaana.

**Overlap ki chhoti limit se milne wala graph chhota ho jaata hai.**
