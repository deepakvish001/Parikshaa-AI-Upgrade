## Samasya

**Har alarm ke liye wo pehla minute batao jab crews `l` se `r` sab ek cave me ho sakti hain.**

```text
Input         Output
6 4           3
1 1 2 2 3     4
1 0 2 2 1 0   2
2 4 6
1 5 4
2 4 6
2 1 3
```

Doosre alarm me crew 5 ko akele hi 4 minutes chahiye. Crew 4 uske paas 2 + 2 = 4 par aur crew 6, 0 + 4 = 4 par aa jaati hai, to 4 kaafi hai.

## Samasya samjho

- `a_i` chalne se pehle ka delay hai, tunnel ki length nahi.
- `l` aur `r` crew numbers hain; unki caves kahin bhi ho sakti hain.
- Milne ki jagah cave hi honi chahiye.

> **Note:** Blocks numbers ke blocks hain, tree ke hisse nahi, to akela walk order kaam nahi aata.

## Hal tak pahuncho

### Example 1: do crews, ek late

Crews A aur B ke beech 2 tunnels hain, delays 0 aur 5. Pair A, B ki length 0 + 2 + 5 = 7 hai, aadha 3.5. Par akeli B ka 2 × 5 = 10 hai, aadha 5. Answer 5 hai: A, B ke paas jaakar rukti hai.

**Kyun ye example?** Isse dikhta hai ki crew ka pair khud ke saath bhi kyun chahiye.

### Brute force

Har alarm ke liye har cave try karo aur saare arrivals nikaalo. Ek hi bade alarm me ye ek billion se zyada steps hain.

### Optimal

Cave `i` par `a_i` length ke do dead-end tunnels latkao. Tree me best meeting point sabse door wale ends ke pair ka beech hai. Tunnels do-do hain, isliye `2·a_i` length wala pair `(i, i)` bhi chalta hai, aur beech kabhi dead end ke andar nahi padta. Asli meeting cave me hai, to length ke aadhe ko upar round karo. Do sets ke farthest pair ke ends unke apne farthest pairs ke chaar ends me se hote hain. To crew numbers ka segment tree chaar distances se blocks jodta hai. Walk order par minimums ki table se ek distance O(1) me milti hai.

## Code likho

Input padho, `earliestMeeting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rescue-crews-with-delays-meet-run]]

Time complexity 1.5 hai aur extra space O(n · log n) hai.

Aam galti: pair `(i, i)` chhod dena. Tab bahut late crew ready hone se pehle hi doosron se mil jaati hai.

**Start delay ko ek extra edge bana do, to tree distances ki purani baatein phir se kaam karti hain.**
