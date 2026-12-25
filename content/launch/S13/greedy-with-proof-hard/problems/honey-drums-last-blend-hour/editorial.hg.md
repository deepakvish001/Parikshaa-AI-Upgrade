## Samasya

**Plan ke har badlav ke baad wo sabse pehla hour batao jab tak saare drums ek ban sakte hain.**

```text
Input   Output
3 6     2
1 2     3
1 2     3
1 2     4
1 0     3
2 2     5
1 4
```

`k = 3` ke saath chautha badlav lo. Hour 2 ke teen drums me har ek ka weight 9 hai aur hour 0 wale drum ka 1. Sum 28 hai, 27 se zyada, to hour 3 kaafi nahi aur jawab 4 hai.

## Samasya samjho

- Blends ek tree banate hain. Drums uski leaves hain aur aakhri drum uska root.
- Tables jitni chaho utni hain, to waqt sirf tree ki depth ka lagta hai.
- Akele drum ko koi blend nahi chahiye.

> **Note:** Blend `k` se kam drums le sakta hai, aur drum ruk bhi sakta hai. Isliye khaali jagah chalti hai.

## Hal tak pahuncho

### Example 1: do jaldi wale jode

`k = 3` aur ready hours 0, 0, 1, 1 lo. Weights 1, 1, 3, 3 hain, aur sum 8 hai, 9 se zyada nahi. To hour 2 kaafi hai: pehle hour 0 ke do drums blend karo, phir hour 1 ke teeno drums.

**Kyun ye example?** Hamesha teen sabse pehle wale drums lene se yahan hour 3 aata hai.

### Brute force

Har blend ke liye har group try karna drums ki ginti ke saath exponentially badhta hai.

### Optimal

Aakhri hour `T` ke liye hour `a` ka drum zyada se zyada `T - a` depth par baithta hai. Kraft ki inequality kehti hai ki aisa tree tabhi banta hai jab `k^a` ka sum `k^T` se zyada na ho. Ek badlav ek power jodta ya ghatata hai, to sum base `k` me rakho. Digits negative bhi ho sakte hain: carry ke baad digit 0 hai, aur dobara carry ke liye `k` badlav aur chahiye. Lazy heap sabse upar ki non-zero jagah deta hai. Jab tak upar ka 1 kisi negative digit ke theek pehle khada hai, dono ko mila do. Phir upar ka digit aur agle ka sign jawab tay karte hain.

## Code likho

Input padho, `finishHours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-drums-last-blend-hour-run]]

Time complexity O(q log q) hai aur extra space O(q + largest hour) hai.

Aam galti: Jawab sirf upar ke digit se padhna. Base 3 me digits 1, -2 ka matlab 1 hai, 3 nahi.

**Depth ki limits ko ek sum me badlo, aur tree gayab ho jaata hai.**
