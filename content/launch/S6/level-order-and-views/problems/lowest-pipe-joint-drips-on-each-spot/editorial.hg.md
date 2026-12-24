## Samasya

**Har spot ke liye uske upar ka sabse neeche wala joint batao, tie me sabse chhota number.**

```text
Input        Output
5            9 5 4 6
5 9 6 -1 4
```

Pehla joint 5 spot 0 par akela hai. 9 spot -1 par, 4 spot 1 par aur 6 spot 2 par. Har spot par ek joint hai, to sab dikhte hain.

## Samasya samjho

- Left pipe 1 spot left, right pipe 2 spot right le jaata hai.
- Spot par sirf sabse neeche wala joint gina jaata hai.
- Jis spot par joint nahi, wahan kuch print nahi hota.

> **Note:** Right pipe do spot koodta hai, isliye beech ke kuch spots khaali reh sakte hain.

## Hal tak pahuncho

### Example 1: ek spot par milne wale do joint

`9 2 7 -1 8 5` lo. Joint 9 spot 0 par. 2 -1 par aur 7 2 par. 8, 2 ke neeche spot 1 par hai. 5, 7 ke left hai, wo bhi spot 1 par aur utna hi neeche. To spot 1 par 5 dikhta hai. Jawab 2 9 5 7.

**Kyun ye example?** 8 aur 5 spot aur depth me barabar hain, to chhote number wala niyam test hota hai.

### Brute force

Har spot ke liye poora tree ghoomo aur wahan ka sabse neeche wala joint rakho. Pipes ek lambi tirchhi line hon to ye quadratic hai.

### Optimal

Queue se joints dekho aur saath me spot aur depth le chalo. Har spot ke liye ab tak ka best rakho: zyada depth jeetti hai, aur barabar depth par chhota number. Aakhir me spots left se right padho.

## Code likho

Input padho, `dripMap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lowest-pipe-joint-drips-on-eac-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono pipes ko ek hi spot ka maanna, ya tie me baad wale joint ko jeetne dena.

**Bottom view har column ka aakhri level rakhta hai; tie ka niyam har baar padho.**
