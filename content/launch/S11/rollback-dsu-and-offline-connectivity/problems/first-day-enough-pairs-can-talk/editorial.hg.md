## Samasya

**Har start day ke liye wo pehla din batao jab start ke baad ki tubes kam se kam P pairs ki baat karwa dein.**

```text
Input   Output
5 4 2   2 3 4 -1
1 2
2 3
1 2
2 4
```

Start day 1, day 2 par 3 pairs ke saath safal hota hai. Start days 2 aur 3 ek-ek din baad safal hote hain. Start day 4 ke paas sirf tube 4 hai, to -1.

## Samasya samjho

- Start `s` ki window tubes `s, s+1, ...` hai.
- Pairs unordered hain aur alag rooms ke hain.
- Safalta matlab kam se kam `P`.

> **Note:** Baad ki shuruaat ke paas kam tubes hain, to uska jawab kabhi pehle nahi aata.

## Hal tak pahuncho

### Example 1: ek bekaar tube wala path

`P = 3` aur tubes 1-2, 3-3, 2-3, 3-4: day 1 se pairs 1, 1, 3 hote hain, to jawab 3. Day 3 se 1 aur 3, to jawab 4. Day 2 in dono ke beech hai, to uske liye sirf days 3 aur 4 check karne hain.

**Kyun ye example?** Isse dikhta hai ki do solve hue starts beech wale ka jawab kaise baandh dete hain.

### Brute force

Har start day ke liye khaali se shuru karo aur P pairs tak tubes jodo. 66000 days ke saath ye sau crore se zyada joins ho sakte hain.

### Optimal

Start badhne par jawab sirf badhte hain. `solve(low, high, first, last)` solve karo: starts `low..high`, jawab `first..last` me, aur `high` aur `first` ke strictly beech wali tubes pehle se judi. Beech wala start lo, `first` se pehle ki uski baaki tubes jodo, phir `first` se din jodte jao jab tak `P` pairs na hon. Wahi uska jawab hai. Left par jawab us tak, aur right par jawab wahan se, jo tubes ab common hain unhe jod kar recursion karo. Har istemaal ke baad undo karo. Union by size aur bina path compression wala union find undo kar sakta hai, aur pair ginti dono sizes ke product se badalti hai. Har level sirf apni ranges jitni tubes jodta hai.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-day-enough-pairs-can-tal-run]]

Time complexity O(m log m log n) hai aur extra space O(n + m) hai.

Aam galti: window ko aise slide karna jaise union find se koi bhi tube kisi bhi kram me nikal sakti ho.

**Jawab ek hi taraf chalein par delete mushkil ho, to dono ranges par divide and conquer karo.**
