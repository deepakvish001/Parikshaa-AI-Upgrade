## Samasya

**Har bikri par loss charge ke saath ek-ek unit khareed-bech kar sabse bada munafa nikaalo.**

```text
Input         Output
6 1           10
2 6 9 3 4 8
```

2 aur 3 par khareede unit 9 aur 8 par bikte hain. Har ek par charge 1 ke baad 6 + 4 = 10 milta hai.

## Samasya samjho

- Ek ghante me zyada se zyada ek kaam.
- Charge sirf bikri par lagta hai.
- Na bike unit kuch nahi dete, isliye unhe na khareedna theek hai.

> **Note:** Bikri ke liye pehle kisi ghante me khareeda hua unit chahiye.

## Hal tak pahuncho

### Example 1: ek bikri jo aage shift hoti hai

`f = 1` aur daam 1, 5, 12 lo. 5 par cost 1 wala unit becho, 3 milta hai, aur token 4 daalo. 12 par token sabse sasta hai: 12 - 1 - 4 = 7. Kul 10, jo 1 par khareed kar 12 par bechne ke barabar hai.

**Kyun ye example?** Isse dikhta hai ki jaldi bechna aakhri faisla nahi tha.

### Brute force

Store unit ki har ginti ke liye best paisa rakho. Har ghanta sab update karta hai, 50000 ghanton me karib ek billion steps, bahut slow.

### Optimal

Costs ka min-heap rakho. Daam `p` par, sabse chhota `p - f` se kam ho to use lo aur farak jodo. `p - f` wapas daalo: baad me oonche daam par use lene ka matlab bikri is ghante se us ghante par chali gayi, aur ye ghanta phir free hai. Phir `p` daalo taaki ye ghanta khareed bhi ho sake. Token `p` se chhota ya barabar hai, to pehle wahi use hota hai, aur ek ghanta do baar use nahi hota.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grid-battery-buy-sell-with-los-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: token me `p` daalna, jisse loss charge do baar lagta hai.

**Jab greedy faisla baad me galat ho sakta ho, to use undo karne wala token daalo.**
