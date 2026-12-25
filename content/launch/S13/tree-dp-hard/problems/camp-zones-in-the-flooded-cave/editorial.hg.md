## Samasya

**Har forecast ke liye cavern 1 wale un connected sets ko gino jinme paani wala cavern nahi, modulo 1009.**

```text
Input     Output
5 3       6
1 1 3 3   3
1 4       2
2 2 5
1 3
```

Sookhi cave me cavern 3, 4 zones ka top hai. 4 me paani bharne par 2 bachte hain, to cavern 1 ke (1 + 1) · (2 + 1) = 6 hain.

## Samasya samjho

- f(v) un zones ki ginti hai jinka top v hai: children par f(c) + 1 ka product. Leaf ka 1 hai.
- Paani wale cavern ka f = 0 hai, aur uske neeche ka kuch maayne nahi rakhta.

> **Note:** Factor f(c) + 1 modulo 1009 me 0 ho sakta hai, jaise jab f(c) = 1008 ho.

## Hal tak pahuncho

### Example 1: upar ka ek raasta

Upar ke raaste par sabse neeche f = 1 hai. Agle do caverns ke baaki children 2 aur 3 ke product dete hain. Tab f pehle 2 · (1 + 1) = 4 hota hai, aur phir 3 · (4 + 1) = 15. Jod kar dono kadam 6 · f + 9 hain.

**Kyun ye example?** Jodi (6, 9) neeche ke paani par depend nahi karti, to use ek hi baar taiyaar kar sakte hain.

### Brute force

Har forecast ke liye sab phir se gino: 50000 · 50000 yaani 2.5 billion steps.

### Optimal

Sookhi cave ka f taiyaar karo, aur har cavern se parent tak ka kadam, h · (f + 1). Kadmon ko 1, 2, 4, ... passages ki chhalaangon me jodo. Forecast ke liye sirf paani wale caverns, depth-first order me padosiyon ke milne ki jagah, aur cavern 1 rakho. Sabse gehre se shuru karo. Agle rakhe hue cavern ke theek neeche tak chhalaang lagao, phir us child ka purana factor naye se badlo.

## Code likho

Input padho, `campZones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camp-zones-in-the-flooded-cave-run]]

Time complexity O((n + S) log n), S is the sum of k hai aur extra space O(n log n) hai.

Aam galti: 0 wale factor se divide karna. Baaki factors ka product aur zeros ki ginti alag rakho.

**Badlaav kam, shaant raaste lambe: shaant kadam ek baar jodo aur sirf wahan jao jahan kuch hota hai.**
