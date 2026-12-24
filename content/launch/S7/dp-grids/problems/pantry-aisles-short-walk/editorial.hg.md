## Samasya

**Har aisle par limit ke saath aisles me se best total wala raasta nikaalo.**

```text
Input   Output
2 2 1   3
1 5
2 -3
```

2 shelves me wo ya to upar wali shelf se right jaakar 1 + 5 - 3 = 3 leti hai, ya pehle neeche jaakar 0. To jawab 3 hai.

## Samasya samjho

- Har aisle me cook ghusne aur nikalne wali shelf ke beech ka har jar leti hai.
- Ek aisle me chalna zyada se zyada `k` shelves, upar ya neeche.
- Wo pehli aisle ke upar se shuru karke aakhri aisle ke neeche khatam karti hai.

> **Note:** Kharab jars ki value negative hai, aur raaste me hon to chhod nahi sakte.

## Hal tak pahuncho

### Example 1: ek chhoti chadhai jo ameer aisle ka maal leti hai

Beech me ek ameer aisle ho to wo neeche se ghuskar upar ke jars tak chadh sakti hai, par tabhi jab chadhai `k` se badi na ho. `k` chhota ho to sirf ek hissa milta hai.

**Kyun ye example?** Isse dikhta hai ki dono dishayein matter karti hain, aur limit jawab badal deti hai.

### Brute force

Har aisle me har entry aur exit shelf try karo aur beech ke jars jodo. Lambi aisles me ye bahut slow hai.

### Optimal

Aisle ka running sum `run` lo. Shelf `r` se `s` tak neeche chalne par `run[s+1] - run[r]` milta hai, to `s` ki value `run[s+1]` plus `r` = `s-k` se `s` tak sabse bada `best[r] - run[r]` hai. Upar chalna uska mirror hai. Dono sarakti window par maximum hain, to ek deque jo candidates girte kram me rakhta hai har ek ko constant time me deta hai. Har aisle par do pass kaafi hain.

## Code likho

Input padho, `bestGather` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pantry-aisles-short-walk-run]]

Time complexity O(n · m) hai aur extra space O(n) hai.

Aam galti: cook ko jitna chahe chalne dena, ya upar wali disha bhool jaana.

**Pichhle k jagahon ka best ek sliding window maximum hai.**
