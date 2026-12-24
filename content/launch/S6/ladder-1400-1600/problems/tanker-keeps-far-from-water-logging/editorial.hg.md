## Samasya

**Kone se kone tak sookhe route ki sabse badi safety batao, aur us safety par kam se kam moves.**

```text
Input   Output
3 3     1 4
...
.W.
...
```

Har route beech ki paani wali cell ke paas se ya border se jata hai, jahan koi cell usse ek step door hai, to safety 1 hai aur sabse chhota route 4 moves ka.

## Samasya samjho

- Gap ye nahi dekhta ki cell sookhi hai; ye paani tak ki seedhi step doori hai.
- Route sirf sookhi cells par chal sakta hai.
- Safety pehle, lambai baad me.

> **Note:** Zyada safety wala lamba route chhote route se behtar hai.

## Hal tak pahuncho

### Example 1: ek row jiske ek sire par paani hai

Ek row `W....` lo. Gaps 0, 1, 2, 3, 4 hain, aur pehli cell paani hai, to koi route nahi, jawab `-1 -1`. Ab row `.....` lo jiske neeche row `....W` ho. Upar wali row ki aakhri cell paani ke bagal me hai, to wahan khatam hone wala koi route 1 se zyada safe nahi.

**Kyun ye example?** Isse dikhta hai ki dono siron ki cells safety ko rokti hain.

### Brute force

Har cell ko har water cell se naapo, phir safety badi se chhoti aazmao. 90000 me se aadhi cells paani me hon to pehla kadam hi karib 4 billion checks hai.

### Optimal

Saari water cells ko distance 0 par queue me daalo aur ek breadth-first search chalao; har gap mil jata hai. Tay `k` ke liye sirf kam se kam `k` gap wali cells rakho aur start se search karo; pata chalta hai ki route hai aur uske kam se kam moves. `k` par chalne wala route har chhote `k` par bhi chalta hai, to binary search se sabse badi value lo. Us `k` ke moves hi jawab hain.

## Code likho

Input padho, `safestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tanker-keeps-far-from-water-lo-run]]

Time complexity O(r·c·log(r + c)) hai aur extra space O(r·c) hai.

Aam galti: pehle moves kam karna aur usi ek route ki safety padhna.

**Jab goal sabse achha worst cell ho, to threshold test karo aur us par binary search karo.**
