## Samasya

**Walk ke dauran camp se sabse badi doori batao, aur end point.**

```text
Input        Output
2N3(2EN)4S   11 6 1
```

`2N` ke baad walk (0, 2) par hai. Group `2EN` (2, 1) chalta hai, to 3 copies (6, 5) tak pahunchti hain, doori 11. Phir `4S` (6, 1) par le jaata hai.

## Samasya samjho

- Number sirf apne theek baad wale letter ya group ko repeat karta hai.
- Sabse badi doori har moment ko ginti hai, sirf end ko nahi.
- Numbers me kai digits ho sakte hain.

> **Note:** Walk me 10^15 steps ho sakte hain, to note ko jodna padta hai, kholna nahi.

## Hal tak pahuncho

### Example 1: ek repeat hota detour

`3(E5N5S)` lo. Ek copy (1, 0) chalti hai aur uski `x + y` ki sabse badi value 6 hai, (1, 5) par. Teesri copy (2, 0) se shuru hoti hai, to wo (3, 5) tak jaati hai, doori 8. Jawab `8 3 0` hai.

**Kyun ye example?** Sabse door point na end par hai na pehli copy me.

### Brute force

Note kholo aur ek ek step chalo. 10^15 steps tak ke saath ye namumkin hai.

### Optimal

Doori ko chaar values me todo: `x + y`, `x - y`, `-x + y`, `-x - y`. Block ki har copy me har value barabar badhti hai, to uska peak pehli ya aakhri copy me hota hai. Block uska move aur chaar peaks hai. Stack brackets sambhalta hai: `)` par group bahar wale note ke liye ek block ban jaata hai.

## Code likho

Input padho, `farthest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:folded-walk-note-farthest-poin-run]]

Time complexity O(length of note) hai aur extra space O(depth of brackets) hai.

Aam galti: alag alag moments ke sabse bade `|x|` aur `|y|` ko jod dena.

**Repeat hota block seedhi line me khisakta hai, to uski pehli aur aakhri copy dekho.**
