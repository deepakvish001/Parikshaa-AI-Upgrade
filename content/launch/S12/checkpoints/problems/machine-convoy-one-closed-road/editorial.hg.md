## Samasya

**1 se `n` tak aisa route chuno ki ek road band hone par sabse bura total time sabse kam ho.**

```text
Input   Output
4 5     7
1 2 1
2 4 1
1 3 3
3 4 3
3 4 4
```

Town 2 ke raaste 2-4 band milne par 1 + 1 + 6 = 8 lagta hai. Town 3 ke raaste kabhi 7 se zyada nahi lagta. Isliye wo lambi pehli road leta hai.

## Samasya samjho

- Band road sirf uske end towns se dikhti hai.
- Dikhne ke baad baaki safar us road ke bina ek aam shortest path hai.
- Tab tak plan ek fixed route hai.

> **Note:** Sabse chhota route hamesha best worst case wala plan nahi hota.

## Hal tak pahuncho

### Example 1: tez route jiska backup kharab hai

1 se 3 ki road 1 leti hai, 3 se 4 bhi 1. Ek aur road 1-4 9 leti hai. Town 3 par 3-4 band mile to wapas aakar 9 chalao, total 11. Seedhi road behtar hai: wo 9 leti hai, aur band ho to town 1 par hi dikh jaata hai aur wo 3 ke raaste 2 me pahunchta hai. Jawab 9 hai.

**Kyun ye example?** Isse dikhta hai ki band road kahan pata chalti hai, ye maayne rakhta hai.

### Brute force

Har simple route ko plan maano aur har town par har band ho sakne wali road try karo. Routes exponential hain.

### Optimal

`n` se Dijkstra chalao, `dist` aur tree milta hai. Town `u` par sirf uski tree road ka band hona maayne rakhta hai: `detour[u]` uske bina distance hai. Detour ek aisi road `(x, y)` use karta hai jo `u` ke subtree se bahar jaati hai, to wo `dist[x] + w + dist[y] - dist[u]` hai. Non-tree roads sasti pehle lo aur `x` aur `y` ke beech tree path ke khaali towns ko unki value do, ho chuke towns DSU se skip karo. Phir `n` se ek aur Dijkstra: `value[u] = max(detour[u], w + value[v])`. Key kabhi chhoti nahi hoti, isliye Dijkstra sahi hai.

## Code likho

Input padho, `worstCaseTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:machine-convoy-one-closed-road-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: maan lena ki use band road nikalne se pehle pata hai; jawab chhota aur galat aata hai.

**Har town par buri khabar ki keemat nikaalo, phir us keemat ke hisaab se route chuno.**
