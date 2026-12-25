## Samasya

**Packets ki row rakho jisme add, code se bechna aur position se pick, sab constant time me ho.**

```text
Input   Output
7       9
1 4     6
1 9     4
1 6
3 1
2 9
3 1
3 0
```

Shelf 4, 9, 6 hai, to pehla pick 9 deta hai. 9 bikne par 6 uski jagah aata hai, to agle picks 6 aur 4 dete hain.

## Samasya samjho

- Pick position se hota hai, to row ka kram hi jawab tay karta hai.
- Sale me us code ka sabse naya packet jaata hai.
- Jo code shelf par nahi uski sale se kuch nahi hota.

> **Note:** Packet ko hilaane se uski position badalti hai, umar nahi.

## Hal tak pahuncho

### Example 1: aakhri packet gaddha bharta hai

Shelf par codes 2, 5, 2, 8 rakho. Code 5 becho: position 1 khaali hoti hai aur packet 8 wahan aata hai. Row 2, 8, 2 hai. Ab code 2 becho: sabse naya position 2 par hai, yaani right end, to kuch nahi hilta.

**Kyun ye example?** Isme sale ke dono case dikhte hain: hilaane wala aur bina hilaane wala.

### Brute force

Har packet ka time rakho aur us code ka sabse naya row me scan karke dhoondho. 100000 operations par ye billions of steps hai.

### Optimal

Pick ke liye array chahiye. Bina dhoondhe bechne ke liye har code ke packets ki positions ki list rakho, sabse purana pehle; sabse naya end me hota hai. Jab aakhri packet gaddhe me aata hai, uski list entry badalni padti hai, isliye har slot ye bhi rakhta hai ki wo kaunsi entry hai. Phir entry pop karo, aakhri packet hilao aur nayi position likho. Har step constant time hai.

## Code likho

Input padho, `shelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bag-with-random-pick-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: hile hue code ki aakhri entry badalna, jabki hila packet purana bhi ho sakta hai.

**Gaddha aakhri item se bharo, aur har item ko pata ho ki wo kahan darj hai.**
