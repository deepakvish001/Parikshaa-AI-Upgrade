## Samasya

**Har ek track ke liye, us track ke band hone par sabse kam time nikalo.**

```text
Input   Output
4 5     4 5 2 2 2
1 2 1
2 4 1
1 3 2
3 4 3
2 3 1
```

Route 1-2-4 ka time 2 hai. Track 5 se trolley track 1 se bach sakti hai, aur tracks 3 aur 4 dono se. Route ke bahar koi track band ho to kuch nahi badalta.

## Samasya samjho

- Ek waqt par sirf ek track band hota hai.
- Same bays ke beech doosra track alag track hai.
- Times positive hain aur jud kar 32 bits se bade ho sakte hain.

> **Note:** Chune hue shortest route par jo track nahi, uska jawab normal time hai. Kaam sirf route tracks par hai.

## Hal tak pahuncho

### Example 1: do route tracks ke upar ek bypass

Route 1-2-3-4 lo, times 1, 1, 1, aur ek extra track 1-3 time 5 ka. Extra track bay 1 par route chhodta aur bay 3 par judta hai, to pehle do route tracks ki jagah le sakta hai, time 5 + 1 = 6. Teesre ka koi vikalp nahi, jawab -1.

**Kyun ye example?** Dikhta hai ki har extra track route ke sirf ek lagataar hisse me madad karta hai.

### Brute force

Har track band karke dobara search karo. Route me 20000 tracks ho sakte hain, yaani 30000 tracks par 20000 searches.

### Optimal

Bay 1 aur bay `n` se Dijkstra chalao, aur pehle tree se route fix karo. Har bay ke liye `L` likho, route ki wo jagah jahan bay 1 se uska tree path route chhodta hai, aur `R`, jahan bay `n` tak ka tree path route me judta hai; route bays route hi use karti hain. Route track `i` ke bina best raasta pehle tree par chalta hai, ek bahar ka track `(u, v)` paar karta hai, aur doosre tree par chalta hai, jahan `L[u] ≤ i < R[v]`. To har bahar ka track, dono direction me, `L[u]` se `R[v] − 1` positions ko `d1[u] + w + dn[v]` deta hai. Offers sort karo aur har offer sirf khali positions bhare; bhari positions disjoint set se chhodo.

## Code likho

Input padho, `detourTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-time-when-one-track-fa-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: chune track ki jagah do route bays ke beech ke har track ko hata dena.

**Ek edge hatne par shortest path purane trees se sirf ek baar bahar jata hai.**
