## Samasya

**Side ya corner se jude coins ke un groups ko ginna jinme kam se kam `k` coins hon.**

```text
Input   Output
3 5 3   1
o....
.o..o
..o..
```

Upar left, beech aur teesri row ke coins corner se corner chhoote hain, isliye wo 3 ka ek hoard hain. Right wala akela coin `k = 3` ke liye chhota hai.

## Samasya samjho

- Ek square ke aath tak padosi ho sakte hain.
- `k` neeche ki seema hai: theek `k` coins wala hoard bhi gina jaata hai.
- Map apne kinaron par ghoom kar nahi judta.

> **Note:** Chaar directions ko aath karne se kai chhote groups milkar ek bada group ban sakte hain.

## Hal tak pahuncho

### Example 1: zigzag chain

Rows `o.o` aur `.o.` lo, `k = 2`. Left coin beech wale ko corner se chhoota hai, aur beech wala right wale ko bhi usi tarah. Teeno milkar 3 coins ka ek hoard hain, to jawab 1 hai.

**Kyun ye example?** Sirf side wale padosi hote to is map me ek ek coin ke teen hoards hote aur jawab 0 hota.

### Brute force

Har coin ko label do aur chhoote hue coins baar baar chhota label copy karein. Lambi chain me bahut rounds lagte hain, aur aakhir me labels ginna bhi slow hai.

### Optimal

Squares scan karo. Har aise coin se jo abhi khoda nahi gaya, stack se search chalao. Coin ko push karte hi khoda hua mark karo, taaki wo do baar na gina jaaye. Har nikle coin ke aaspaas ka 3 by 3 block dekho, map ke andar rehte hue. Stack khaali hone par hoard poora hai: usme kam se kam `k` coins hon to ek jodo. Har coin ek baar nikalta hai aur sirf nau squares dekhta hai.

## Code likho

Input padho, `bigHoards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:treasure-map-coin-hoards-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: `>= k` ki jagah `> k` likhna, jisse theek `k` coins wale saare hoards chhoot jaate hain.

**Flood fill me step ki shakal sirf padosiyon ki list jaanti hai.**
