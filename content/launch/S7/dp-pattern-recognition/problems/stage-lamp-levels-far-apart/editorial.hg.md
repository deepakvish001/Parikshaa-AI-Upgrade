## Samasya

**Wo settings gino jisme har padosi jodi ka fark kam se kam `d` ho.**

```text
Input   Output
3 2     2
1 3
1 3
1 3
```

d = 2 aur levels 1 se 3 par sirf 1 aur 3 ke beech jaa sakte hain, to 2 settings.

## Samasya samjho

- Har lamp ki apni range hai.
- Theek d fark allowed hai.
- Ginti modulo 1000000007 me li jaati hai.

> **Note:** d = 0 par koi niyam nahi, aur jawab range sizes ka product hai.

## Hal tak pahuncho

### Example 1: levels 1 se 4 wale do lamps aur d = 2

Pehle lamp ka level 1, level 3 aur 4 allow karta hai. Level 2, 4 allow karta hai. Level 3, 1 allow karta hai. Level 4, 1 aur 2. Kul 2 + 1 + 1 + 2 = 6 settings.

**Kyun ye example?** Isse dikhta hai ki har level ke saathiyon ka ek nichla aur ek upari group hai.

### Brute force

Saari settings try karo. 1500 lamps aur 2000 levels par ye namumkin hai.

### Optimal

Rakho ki pehle lamps ki kitni settings har level par khatam hoti hain. Naya level v pehle ke v − d tak aur v + d se upar ke levels lete hai. Pichhli row ke prefix sums dono group totals constant time me dete hain. Har lamp par ek pass sums ka aur ek pass nayi row ka. d = 0 par dono group v par overlap karte, isliye poora total lo.

## Code likho

Input padho, `countShows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stage-lamp-levels-far-apart-run]]

Time complexity O(n · V), V = 2000 hai aur extra space O(V) hai.

Aam galti: d = 0 par bhi dono groups jodna. Tab barabar level do baar gina jaata hai.

**Jab nayi value purani values ki poori range jodti ho, to prefix sums use ek step bana dete hain.**
