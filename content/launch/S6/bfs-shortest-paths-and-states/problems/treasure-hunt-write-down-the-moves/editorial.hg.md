## Samasya

**Khazane tak moves ki sabse chhoti list print karo jo dictionary order me pehli ho.**

```text
Input   Output
3 4     DDRRR
S..#
.#..
...T
```

Khazana 5 moves door hai. Shuru me neeche ja sakte hain aur `D` sabse chhota letter hai, to list `D` se shuru hoti hai. Aakhir me `DDRRR` banti hai.

## Samasya samjho

- List ko pehle length se, phir letter by letter parkha jaata hai.
- Letters ka kram `D`, `L`, `R`, `U` hai.
- Deewaron se ghira khazana `-1` deta hai.

> **Note:** Sabse chhota pehla letter tabhi kaam ka hai jab us move ke baad bhi path sabse chhota rahe. Isliye khazane se dooriyan chahiye.

## Hal tak pahuncho

### Example 1: ek chhota khula maidaan

2 by 2 khula grid lo, S upar baayen aur T neeche daayen. S ke dono padosi T se 1 move door hain. `D`, `R` se chhota hai, to jawab `DR` hai.

**Kyun ye example?** Do paths ki length barabar hai, isliye faisla sirf letter order karta hai.

### Brute force

Har square par best list rakho aur padosiyon se sudhaarte raho. 100000 squares aur lambi lists ke saath ye bahut slow hai.

### Optimal

Khazane se breadth-first search chalao, taaki har square ko T tak ki doori pata ho. S se shuru karo. Chaaron directions ko D, L, R, U ke kram me dekho aur pehla padosi lo jiski doori theek ek kam ho. T par pahunchne tak dohrao. Har chunaav path ko shortest rakhta hai, aur us jagah par sabse chhota letter deta hai.

## Code likho

Input padho, `treasureMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:treasure-hunt-write-down-the-m-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: koi direction sirf isliye chunna ki map par wo paas lagti hai. Deewarein us raaste ko lamba bana sakti hain.

**End se naapo, phir start se chuno.**
