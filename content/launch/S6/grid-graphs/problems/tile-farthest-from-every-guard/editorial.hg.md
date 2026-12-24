## Samasya

**Floor tile se uske nearest guard ki sabse badi doori batana, ya -1 agar kisi tile tak koi guard na pahunche.**

```text
Input   Output
2 5     2
G...G
.##..
```

Row 1 ke dono siron par guards hain. Row 1 ki beech wali tile dono se 2 steps door hai, aur kisi floor tile ko isse zyada nahi chahiye.

## Samasya samjho

- Guard wali tile ki doori 0 hai.
- Har tile ko sirf apne sabse paas wale guard se matlab hai.
- Ek bhi floor tile pahunch se bahar ho to poora jawab -1 hai.

> **Note:** Guards ek doosre ki tiles se guzar sakte hain.

## Hal tak pahuncho

### Example 1: do guards wala corridor

6 tiles ka corridor `G....G` lo. Left se intezaar 1, 2, 3, 4 hai, aur right se 4, 3, 2, 1. Har tile par chhoti value lene se 1, 2, 2, 1 milta hai, to jawab 2 hai.

**Kyun ye example?** Isse kaam ka kram dikhta hai: pehle har tile ka nearest guard, aur uske baad hi un values me sabse badi.

### Brute force

Har guard se poori search chalao aur har tile ki sabse chhoti value rakho. 100000 tiles par hazaaron guards ho to ye karodon steps hain.

### Optimal

Socho ek extra start hai jo har guard ke bagal me hai. Isliye shuru me saare guards ko distance 0 ke saath queue me daalo aur ek hi BFS chalao. Queue tiles ko badhti doori ke kram me deti hai, to tile ka pehla visit hi sabse achha hai. Phir har floor tile dekho: koi chhoot gayi ho to -1, warna sabse badi doori lo.

## Code likho

Input padho, `worstWait` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tile-farthest-from-every-guard-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: chhooti hui tiles bhool jaana aur pahunchi hui tiles ki sabse badi doori print kar dena.

**Kai sources ko ek queue chahiye, kai searches nahi.**
