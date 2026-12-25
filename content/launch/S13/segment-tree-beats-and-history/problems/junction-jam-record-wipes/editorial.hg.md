## Samasya

**Range changes aur range wipes ke baad, boards ki ek range par sabse bada number batao.**

```text
Input      Output
4 5        9
3 5 2 4    4
1 1 3 4
1 2 4 -6
3 1 4
2 2 3
3 2 4
```

Junction 2 ka score 9 tak jaakar 3 ho jaata hai, par uska board 9 rakhta hai. Wipe ke baad board 2 se 4 par 3, 0 aur 4 hain.

## Samasya samjho

- Score aur board do alag number hain. Girne par sirf score badalta hai.
- Wipe 0 nahi likhta. Wo abhi ka score likhta hai.

> **Note:** Events ka kram zaroori hai. Wipe se pehle ki badhat bhula di jaati hai, baad ki nahi.

## Hal tak pahuncho

### Example 1: ek block par teen events ruke hain

2 aur 5 score wale block par `+6`, ek wipe, phir `-4` aata hai. Total 2 hai. Wipe ke baad se running total wipe ke waqt 6 tha aur phir 2, to peak 6 hai. Boards par 8 aur 11 hona chahiye, aur scores 4 aur 7.

**Kyun ye example?** Ginti me wo peak aata hai jo wipe ke pal par tha, na 0 aur na aakhri total.

### Brute force

Har event me poori range par chalo. 50000 junctions aur 25000 events me ye karib 1.25 billion steps hain.

### Optimal

Segment tree me har block ka sabse bada score aur sabse bada board rakho. Ruke hue tag ke teen hisse hain: `total`, `high` (ruke hue aakhri wipe ke baad se, ya tag khaali tha tab se, sabse uncha running total) aur `wiped`. Node ka board `cur + high` banta hai. Use purane board se compare karte hain, ya `wiped` ho to purane ki jagah likh dete hain. Jab naya tag purane se judta hai, to uska peak purane `total` se shuru hota hai. Naya wipe purane `high` ko hata deta hai.

## Code likho

Input padho, `jamRecords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:junction-jam-record-wipes-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: tags ko galat kram me jodna, ya wipe ke baad purana peak rakhna. Ye tabhi dikhta hai jab dono tags ek hi node par ruke hon.

**Tag ko events ki chhoti list samjho, aur jodne ka niyam list ko kram se padhne par mil jaata hai.**
