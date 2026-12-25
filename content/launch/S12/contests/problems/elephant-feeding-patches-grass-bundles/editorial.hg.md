## Samasya

**Har patch par 0 se K gatthar aise chuno ki patch kharche aur pair penalties ka jod sabse kam ho.**

```text
Input       Output
1 3 2 2 3   6
6 2 0
4 1 6
0 3 8
```

1, 1 aur 0 gatthar par patches ka kharcha 3 hai, pehle pair me theek 2 hain to kuch nahi dena, aur doosre me 1 kam hai to 3 dene hain.

## Samasya samjho

- Har patch ki apni `K + 1` kharchon ki list hai, kisi kram me nahi.
- Pair wo do patches hain jinki ek side judi hai.
- Penalty utni badhti hai jitna dono patches ka jod `T` se door ho.

> **Note:** 9^64 tak choices hain, aur ek row ki hi 9^8 hain.

## Hal tak pahuncho

### Example 1: do patches

Do patches lo, K = 1, T = 1, W = 4, pehle ke kharche 0 aur 3, doosre ke 0 aur 1. 0, 0 chuno to 4. 1, 0 chuno to 3. 0, 1 chuno to 1, jo sabse achha hai.

**Kyun ye example?** Har patch ki akele sabse sasti ginti saath me sabse achhi nahi hoti.

### Brute force

Har patch par har choice try karo. Kuch patches ke aage ye namumkin hai.

### Optimal

Har patch ki ek chain S, v1, ..., vK, T banao. Edge number x kaatne ka matlab x gatthar, aur ulti infinite edges ek chain me ek hi cut hone deti hain. Difference wali penalty levels ke jod ke roop me likhi ja sakti hai: wo un t ko ginti hai jahan "a kam se kam t hai" aur "b + s kam se kam t hai" me se theek ek sach ho. To un do chain nodes ko dono taraf W capacity se jodo. Hamari penalty jod par hai. Grid ko chess board ki tarah rango aur kale patches par y = K - x lo. Har pair me dono rang ka ek patch hai, aur `|a + b - T| = |a - y - (T - K)|`. Chain ke bahar wale levels source ya sink hain; source-sink wala edge aisi penalty hai jo har choice deti hai. Minimum cut hi jawab hai.

## Code likho

Input padho, `minCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:elephant-feeding-patches-grass-run]]

Time complexity max flow on R*C*K nodes hai aur extra space O(R*C*K) hai.

Aam galti: shift ulta kar dena. White chain ka level `t` kale chain ke level `t - (T - K)` se judta hai.

**Jab padosiyon ke jod par penalty ho, to bipartite graph ki ek side flip karo aur cut lo.**
