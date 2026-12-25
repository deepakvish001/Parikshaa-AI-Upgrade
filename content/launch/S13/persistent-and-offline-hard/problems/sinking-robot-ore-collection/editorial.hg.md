## Samasya

**Ek robot jo samples le sakta hai unki sabse badi keemat batao, har metre chalne ka `c` ghata kar.**

```text
Input      Output
5 2        24
1 3 1 10
3 5 2 9
4 1 2 8
6 4 5 7
7 2 3 12
```

Second 1, 4 aur 7 ke samples metre 3, 1 aur 2 par hain aur gehre hote jaate hain. Robot kul 3 metre chalta hai, to kamaai 30 - 6 = 24 hai.

## Samasya samjho

- Sample `i`, `j` se theek pehle aa sakta hai agar `d[i] ≤ d[j]` aur `|x[i] - x[j]| ≤ t[j] - t[i]` ho.
- Tab robot `c` times distance deta hai.
- Jawab 2^31 se bada ho sakta hai.

> **Note:** Sirf samples ki chain matter karti hai. Do samples ke beech robot seedha chalta hai.

## Hal tak pahuncho

### Example 1: teesre sample tak do raaste

`c = 1` lo. Sample A second 1, metre 1 par hai, keemat 5; B second 2, metre 6, keemat 6; C second 6, metre 4, keemat 7, sab ek hi depth par. A se robot C tak 5 - 3 = 2 lekar aata hai, B se 6 - 2 = 4. To C par 11 hote hain.

**Kyun ye example?** A, C ke left me hai aur B uske right me. Dono walks ke liye do alag rules chahiye.

### Brute force

Har sample ke liye har pehle wala sample try karo. 40000 samples par ye karib 800 million pairs hain.

### Optimal

Lagta hai chaar rules chahiye: depth, time, place aur speed. Par right ki walk me `x[i] ≤ x[j]` aur `t[i] - x[i] ≤ t[j] - x[j]` jodne par `t[i] ≤ t[j]` mil jaata hai, to time ka rule free hai. Left ki walk `t + x` ke saath waisi hi hai. Depth se aur phir time se sort karo, aur pehla half solve karo. Phir dono halves ko `t - x` ke order me sweep karo: pehla half apni place par `best + c · x` rakhta hai, doosra half apni place tak ki sabse badi value poochta hai. Left ke liye yahi `t + x` se karo. Uske baad doosra half solve karo.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sinking-robot-ore-collection-run]]

Time complexity O(n log^2 n) hai aur extra space O(n log n) hai.

Aam galti: pehle dono halves solve karna aur baad me values dena. Tab doosre half ke andar ki chains pehle ka sab kuch kho deti hain.

**Ek aur dimension jodne se pehle dekho ki koi rule baaki rules se apne aap to nahi aata.**
