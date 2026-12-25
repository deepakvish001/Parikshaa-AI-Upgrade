## Samasya

**Dredger raaste ke har step par 1 tokri zyada daalte hain, aur tumhe raaste aur subtree ke totals batane hain.**

```text
Input     Output
5 6       9
1 1 2 2   5
1 4 3 2   6
2 1 4     15
3 2
1 5 5 1
2 4 5
3 1
```

4 se 3 ka safar gate 4 par 2, gate 2 par 3, gate 1 par 4 aur gate 3 par 5 daalta hai. Raaste aur subtree ke sawaal inhe jodte hain.

## Samasya samjho

- Ginti `u` se shuru hoti hai, isliye `u` aur `v` badalne se kisko zyada milta hai ye badal jaata hai.
- Dono hisson ke meeting gate ko gaad ek hi baar milti hai.
- Gaad saare safaron ki judti rehti hai.

> **Note:** Ek chain block ke gates ko lagataar badhti ya ghatti matra milti hai, isliye har block ka ek constant kaafi nahi.

## Hal tak pahuncho

### Example 1: mudne wala safar

Gate 1 ke neeche gates 2 aur 3 lo, aur s = 10 ke saath 2 se 3 ka safar. Depth 0, 1, 1 hai. Upar jaate hue gate x ko 10 + 1 - depth milta hai: gate 2 ko 10, gate 1 ko 11. Neeche jaate hue meeting depth 0 hai, to gate 3 ko 11 + 1 = 12.

**Kyun ye example?** Isse dono formule dikhte hain, aur ye ki dono start ki depth use karte hain.

### Brute force

Har safar par gate-gate chalkar jodo, aur sawaal par phir chalo. 20000 queries me har ek ke 30000 steps tak.

### Optimal

Meeting gate ko l maano. Upar wale hisse ka gate x start se dep[u] - dep[x] step door hai, to use (s + dep[u]) - dep[x] milta hai. Neeche wale hisse me use (s + dep[u] - 2 dep[l]) + dep[x] milta hai. To har gate ka total C + K guna uski depth hai, aur ek safar kuch chain ranges par C me constant aur K me 1 ya -1 jodta hai. Positions ka sum = C ka sum plus K guna depth ka sum. C aur K ke differences, aur har difference guna uska shuru, Fenwick trees me rakhne se depth ke prefix sum ke saath koi bhi prefix sum mil jaata hai. Heavy child pehle wali numbering se subtree bhi ek range rehta hai.

## Code likho

Input padho, `siltBaskets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:silt-baskets-grow-along-route-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: har chain block par ginti dobara shuru karna.

**Path par progression depth me linear hai, to values ki jagah do coefficients rakho.**
