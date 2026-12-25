## Samasya

**Repair plan banao, phir har tanker ke raaste ka sabse bada kharcha aur wo kitni baar aata hai, batao.**

```text
Input   Output
5 5 4   7 2
1 2 4   7 1
2 3 7   4 1
3 4 7   7 2
1 4 7
4 5 2
1 4
5 3
1 2
5 1
```

Plan line 1-2-3-4-5 hai, kharche 4, 7, 7, 2. Raaste 1 se 4 me 7 wali do sadkein hain. Raaste 5 se 3 me 2 aur 7 hain, to 7 ek baar.

## Samasya samjho

- Plan kharche ke kram aur sadak numbers se tay hota hai.
- Raaste sirf plan ki sadkein lete hain, chahe koi seedhi sasti dikhne wali sadak ho.
- `a = b` wale tanker ka jawab `0 0` hai.

> **Note:** Barabar kharchon me alag tie rule se alag tree aur alag ginti aa sakti hai.

## Hal tak pahuncho

### Example 1: do barabar choti wali line

Ek raasta lo jiske kharche 5, 2, 5, 3 hain. Maximum 5 hai aur do baar aata hai. Ise (5, 2) yaani (5, ek baar) aur (5, 3) yaani (5, ek baar) me baanto. Barabar maximum jodne par ginti judti hai: (5, do baar).

**Kyun ye example?** Maximum barabar hone par ginti jodni padti hai, aur ye yahi dikhata hai.

### Brute force

Har tanker ke liye tree me `a` se `b` tak search: har tanker O(n), kul karib 400 million steps.

### Optimal

Disjoint set se plan banao; wo tree hai. Use gaon 1 par root karo aur har gaon ki depth, aur har do ki power ke liye utni sadkein upar wala ancestor aur us hisse ka (maximum, count) rakho. Raasta dono siron se unke milne ke point tak upar jaata hai. Pehle gehra sira uthao, phir dono saath, raaste ke pairs jodte hue. Har tanker par karib 30 joins.

## Code likho

Input padho, `routeWorst` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:worst-road-count-on-tanker-rou-run]]

Time complexity O(m log m + (n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: do hisson ka maximum barabar hone par sirf ek ginti rakhna.

**Jo bhi niyam do hisson ko jod sake, wo binary lifting par chal sakta hai.**
