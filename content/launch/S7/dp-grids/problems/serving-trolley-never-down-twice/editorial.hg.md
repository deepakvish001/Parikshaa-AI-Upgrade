## Samasya

**Farsh par right-aur-down raaste gino jo lagataar do baar down nahi jaate.**

```text
Input   Output
3 3     3
```

3 by 3 farsh par do down aur do right hain. Chhe orders me se sirf DRDR, DRRD aur RDRD down ko alag rakhte hain.

## Samasya samjho

- Har raaste me `n - 1` down aur `m - 1` right moves hain.
- Rok sirf down par hai.
- Start se pehle koi move nahi.

> **Note:** Ek hi tile par aage ke moves is par nirbhar hain ki aap kaise aaye.

## Hal tak pahuncho

### Example 1: chhota farsh

2 by 2 farsh par upar wali row ko right counts 1 aur 1 milte hain. Start ke neeche wale tile ko down count 1. Aakhri tile ko baayein se right 1 aur upar se down 1, kul 2.

**Kyun ye example?** Isse dono ginti ek tile par milti dikhti hain.

### Brute force

Har raasta chalo aur down ke baad down roko. 700 rows aur columns par raaste ginti se bahar hain.

### Optimal

Har tile par do ginti rakho. Right se aane par baayein tile ki dono ginti lo. Down se aane par upar tile ki sirf right wali. Har row ke liye ek-ek array kaafi hai: overwrite se pehle `across` ko `down` me copy karo. Jodte waqt remainder lo.

## Code likho

Input padho, `trolleyRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:serving-trolley-never-down-twi-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har tile par ek hi ginti rakhna, jisse pata nahi chalta ki aakhri move down tha.

**Jab niyam pichhle move par ho, to pichhla move state me daalo.**
