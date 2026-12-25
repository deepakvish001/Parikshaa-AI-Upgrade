## Samasya

**Har alag offer ke liye naye gaon samet naya sabse sasta network nikaalo.**

```text
Input           Output
5 4             21
1 2 4           122
2 3 9           9
3 4 2           25
3 5 7
2 1 5 4 3
1 5 100
3 1 1 4 1 5 1
2 2 3 2 8
```

Purana network 22 ka hai. Offer 1 me 3 aur 5 judte hain aur 9 wala tunnel band hota hai. Offer 2 me 100 judta hai. Offer 3 me 1 wale teen tunnels judte hain aur 9 aur 7 band hote hain. Offer 4 gaon 2 tak ke do tunnels me se sasta wala hi rakhta hai.

## Samasya samjho

- Purane tunnels ek tree banate hain.
- `k` tunnels wala offer zyada se zyada `k - 1` purane tunnels band kar sakta hai.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Offers ek doosre se alag hain.

## Hal tak pahuncho

### Example 1: meeting point wale teen offered gaon

Purane tunnels 2-1 (9), 2-3 (1), 2-4 (1) lo, aur kharcha 2 ke naye tunnels gaon 1, 3 aur 4 tak. Gaon 2 branch point hai. Kruskal pehle 1 wale do purane tunnels leta hai, phir 1 aur 3 tak ke naye tunnels. Paanchon jagah jud gayi, to 9 band ho jaata hai. Total 6.

**Kyun ye example?** Meeting point zaroori hai: uske bina do raaston ka saanjha hissa do baar gina jaata.

### Brute force

Har offer ke liye saare purane tunnels aur offer par spanning tree chalao. Ye 15000 tunnels par 10000 baar hai.

### Optimal

Naya sabse sasta network sirf purane tunnels aur offered tunnels use karta hai. Purane tree ke us hisse me jahan na offered gaon hai na branching, sab tunnels rehte hain, sivaye shayad sabse mehnge ke, kyunki kisi ko bhi band karne se wahi link kat-ta hai. To sirf offered gaon aur unke branch points rakho, jo depth first order me padosiyon ke common ancestors hain. Is chhote tree ki har edge ko binary lifting se path maximum do. In edges aur offer par Kruskal batata hai kaunse maximum bachte hain: total = purana sum - saare maximum + naya tree.

## Code likho

Input padho, `joinCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:new-hamlet-joins-tunnel-networ-run]]

Time complexity O((n + K) log n), K is the sum of all k hai aur extra space O(n log n) hai.

Aam galti: har naye tunnel ko sirf ek doosre naye tunnel se compare karna, jisse ek hi purana tunnel do baar band gina ja sakta hai.

**Tree ko kaam ke gaon tak sikodo, aur sirf wahi rakho jo hat sakta hai.**
