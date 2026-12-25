## Samasya

**Rooms ke har pair ke liye batao ki raaste ki kam se kam kitni cables reset karein ki ek hi channel ho.**

```text
Input   Output
6 3     1
1 2 7   1
1 3 7   0
2 4 7
2 5 2
3 6 4
4 6
5 3
6 6
```

`4 6` ke raaste me chaar cables channels 7, 7, 7 aur 4 par hain. 7 rakhne par sirf aakhri reset hoti hai. `5 3` me channel 2 wali ek cable reset hoti hai. `6 6` me koi cable nahi.

## Samasya samjho

- Har cable `a b c` hai, kisi bhi order aur kisi bhi direction me di gayi.
- Channels sirf 40 hain.
- Ek pair agle pair ke liye kuch nahi badalta.

> **Note:** Path par pehle se maujood channel rakhna hamesha best hai, to jawab path ki lambai minus sabse common channel ki count hai.

## Hal tak pahuncho

### Example 1: do sides jinke favourite alag hain

Room 1 ki ek side par room 4 tak channels 3, 3, 3 hain, doosri par room 6 tak 8, 8. 4 se 6 tak path me paanch cables hain. Channel 3 teen baar hai, to do cables reset hoti hain. Har side ka favourite alag chunne se galat jawab 0 aata.

**Kyun ye example?** Isse dikhta hai ki dono sides ki counts pehle channel ke hisaab se jodni hain, phir sabse badi leni hai.

### Brute force

Har pair ke liye path dhoondo aur uske channels gino. 30000 rooms aur 30000 pairs me ye karib 900 million steps hain.

### Optimal

Tree ko room 1 se root karo. Bina recursion ek baar chalo, aur har room ko parent ki 40 counts ki copy do, ek jod kar. Rooms `u` aur `v` aur unke meeting room `t` ke liye channel `c` `count[u][c] + count[v][c] - 2 * count[t][c]` baar aata hai. `t` ko 1, 2, 4, ... kadam ke jumps wali table se dhoondo. Path me `depth[u] + depth[v] - 2 * depth[t]` cables hain.

## Code likho

Input padho, `fewestChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-cable-one-chann-run]]

Time complexity O((n + q) · (40 + log n)) hai aur extra space O(n · (40 + log n)) hai.

Aam galti: meeting room ke dono taraf ki sabse badi count alag-alag lekar jodna. Dono sides ko ek hi channel use karna hai.

**Root se li gayi counts ghatayi ja sakti hain, to koi bhi path numbers ki teen rows hai.**
