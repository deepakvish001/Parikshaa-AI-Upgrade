## Samasya

**Har test ke liye nikalo ki agli line ka kharcha na de paane se pehle pulse kitna chalta hai.**

```text
Input     Output
4 3       0 1
2 3 4 2   9 4
3 4 2 5   2 3
2 3 0 4
1 0
1 25
4 2
```

Test 2, 25 units se shuru hota hai. Wo 1, 2, 3 aur 4 ki saari batteries leta hai aur pehla round 2 par 20 units ke saath khatam karta hai. Ek lap 11 ka hai, to ek poora lap aata hai, phir do lines aur, 4 par khatam.

## Samasya samjho

- Battery tab judti hai jab pulse pehli baar transformer par khada hota hai, paise dene se pehle.
- Jis pehli line ka kharcha nahi de paata, wahin ruk jaata hai.
- Jawab hai lines ki ginti aur transformer number.

> **Note:** Har line kam se kam 1 leti hai aur batteries khatam ho jaati hain, to har pulse rukta hai.

## Hal tak pahuncho

### Example 1: chhoti tail ke peeche ek self loop

to = 2, 2 lo, kharche 4, 3 aur batteries 0, 5. 1 se 6 ke saath shuru karo. 4 dekar 2 bache aur 2 par pahuncho. 5 lo to 7. Ab har lap 3 ka hai aur kuch nahi judta, to do laps aate hain aur 1 bachta hai. Pulse 3 lines chala aur 2 par ruka.

**Kyun ye example?** Isse pehli visit, jahan batteries ginti hain, se loop, jahan sirf kharcha hai, tak ka badlaav dikhta hai.

### Brute force

Line-line chalo. 10^15 units par ek hi test me 10^14 moves lag sakte hain. Poore laps chhod bhi do to har test n lines tak chalta hai.

### Optimal

Jab tak pulse kisi dekhe hue transformer par wapas nahi aata, har battery nayi hai. Line number i chalne ki shart hai ki us tak w minus b ka running total e se zyada na ho. 2^j lines ka jump apna total aur andar ka sabse bada running total rakhta hai, aur do halves max(left, leftTotal + right) se judte hain. Greedy jump karo, alag transformers ki ginti se aage kabhi nahi. Pulse pehle ruk gaya to kaam khatam. Warna wo apne loop par hai aur batteries nahi bachi, to lap ke kharche se divide karo aur sirf kharche se ek baar aur jump karo.

## Code likho

Input padho, `runPulses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pulse-that-collects-battery-bo-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: jump ka sirf total check karna, kyunki jump me aage wali batteries wo jagah chhupa deti hain jahan pulse pehle hi atak gaya tha.

**Ek baar milne wale faayde pehle rho me hain; uske baad walk periodic hai.**
