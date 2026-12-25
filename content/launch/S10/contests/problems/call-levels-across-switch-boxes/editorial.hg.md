## Samasya

**Box 1 se box n ka sabse sasta raasta batao, jab har cable ko apna level chahiye aur sirf badhane ka paisa lagta hai.**

```text
Input      Output
4 4        7
1 2 1 5
2 4 1 3
1 3 2 1
3 4 10 1
```

Pehle sample me signal ek baar 5 tak chadhta hai, aur agli cable ke liye 3 par utarna free hai, to total 7 hai.

## Samasya samjho

- Baaki raaste ka cost box aur current level dono par depend karta hai.
- Ghatana free hai, badhane me theek gap jitna lagta hai.
- Cable jitni baar use ho, delay utni baar lagta hai.

> **Note:** Jawab `10^13` se upar ja sakta hai, to 64-bit integers lo.

## Hal tak pahuncho

### Example 1: mehengi shuruaat jo kaam aa sakti hai

Box 1 aur 2 ko do baar jodo: level 1 par delay 5, aur level 20 par delay 3. Ek aur cable 2-3 ka delay 0 aur level 20 hai. Pehli cable call ko 6 units me box 2 tak laati hai, phir 1 se 20 tak chadhne ke 19 lagte hain: total 25. Doosri 23 units me box 2 pahunchti hai aur aage kuch nahi lagta: total 23.

**Kyun ye example?** Isse dikhta hai ki sirf box ka best cost faisla nahi karta: level saath me rakhna padta hai.

### Brute force

Har box aur har level ka cost rakho aur saari cables baar baar relax karo. 25000 cables ke liye bahut slow.

### Optimal

Box ko sirf apni cables ke levels chahiye. Har aise jode ki ek state banao aur box ke levels sort karo. Padosi states jodo: upar jaane me difference, neeche 0. Kai levels chadhna jud kar theek gap banta hai, to chain saare pairs ka kaam karti hai. Cable apne level wali do states ko delay ke cost se jodti hai. Box 1 ke sabse chhote level se, uska paisa dekar, shuru karo aur Dijkstra tab tak chalao jab tak box `n` ki state na nikle.

## Code likho

Input padho, `cheapestCall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:call-levels-across-switch-boxe-run]]

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: box par har do levels, ya har do cables ko jodna. 25000 cables wala box ise quadratic bana deta hai.

**Jab badlav ka cost do values ke difference jitna ho, to sorted values ki chain banao.**
