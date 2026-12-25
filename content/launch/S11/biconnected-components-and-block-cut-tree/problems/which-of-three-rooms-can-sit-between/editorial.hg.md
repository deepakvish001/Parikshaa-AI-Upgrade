## Samasya

**Teen kamron me batao ki kaun sa baaki do ke beech bina repeat wali trip par aa sakta hai.**

```text
Input   Output
6 6 3   111
1 2     110
2 3     010
3 1
3 4
4 5
5 6
1 2 3
1 2 5
1 4 6
```

Pehle sawaal ke teeno kamre ek loop par hain, to sabko 1 milta hai. Doosre sawaal me kamra 5 loop se do darwaze door hai, to use 0 milta hai.

## Samasya samjho

- Trip koi kamra dobara nahi le sakti, to ek hi darwaze se jaakar wapas nahi aa sakti.
- Har sawaal me usi teen kamron ke teen alag check hain.
- Building judi hai, to do kamron ke beech trip hamesha hoti hai.

> **Note:** Cut room se ek baar guzarna theek hai, par uske peeche wale hisse me jaane ke liye wo kamra do baar chahiye.

## Hal tak pahuncho

### Example 1: poonchh wala ek loop

Kamre 1 se 4 lo jahan 1, 2, 3 loop banate hain aur 4, kamra 1 se latka hai. Sawaal 4, 2, 3 me kamra 4 beech me nahi aa sakta, kyunki wo dead end hai. Kamra 2 aa sakta hai: 4, 1, 2, 3 chalo. Kamra 3 bhi: 4, 1, 3, 2. Jawab 011 hai.

**Kyun ye example?** Isme ek dead end fail hota hai aur do kamre loop ko dono taraf ghoom kar chal jaate hain.

### Brute force

Do kamron ke beech har trip try karo aur teesra kamra dhoondho. Bahut loops ho to trips ki ginti exponential badhti hai, to ye sirf thode kamron par chalta hai.

### Optimal

Low-link values se passages ko biconnected blocks me baanto aur har block ko uske kamron se jodo: yahi block-cut tree hai. x se y ki trip theek tree path wale blocks se kram me guzarti hai. Block ke andar entry aur exit ke beech kisi bhi teesre kamre se raasta hamesha milta hai. Isliye w tab chalta hai jab wo path par ho ya path ke kisi block se juda ho, yaani path tak doori zyada se zyada 1. Ye doori d(w,x) + d(w,y) - d(x,y) ka aadha hai, jo lowest common ancestor se milti hai.

## Code likho

Input padho, `middleRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-of-three-rooms-can-sit-b-run]]

Time complexity O((n + m) log n + q log n) hai aur extra space O(n log n + m) hai.

Aam galti: sirf bridges par kaatna. Ek kamra share karne wale do loops do blocks hain, aur raaste me ek loop ghoom kar wapas nahi aa sakte.

**Simple paths blocks me rehte hain: poocho ki tree path kin blocks se guzarta hai.**
