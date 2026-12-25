## Samasya

**Camps ke wo pairs gino jinki doori dono reaches se zyada na ho.**

```text
Input     Output
4         3
5 9 3 6
1 2 2
2 3 3
2 4 4
```

Camp 2 baaki sabke saath juda hai aur uski reach 9 hai. Har leaf apni reach ke andar camp 2 tak pahunchta hai, to teen pairs bante hain, aur koi do leaves paas nahi hain.

## Samasya samjho

- `r[i]` camp `i` wale scout ki reach hai.
- Pair ke liye `dist ≤ r[u]` aur `dist ≤ r[v]` dono chahiye.
- Lagbhag 4.5 * 10^8 pairs ho sakte hain, to unhe groups me ginna padega.

> **Note:** Raaste ek tree banate hain, to do camps ke beech theek ek route hota hai.

## Hal tak pahuncho

### Example 1: ek chhoti line

Teen camps ki line lo, dono raaste 2 lambai ke, aur reaches 4, 2, 1. Pehle do camps 2 door hain, aur dono pahunchte hain. Baaki pairs ko aakhri camp ki reach kam se kam 2 aur 4 chahiye, par uski 1 hai. Jawab 1 hai.

**Kyun ye example?** Chhoti seeti wala ek scout do pairs rok deta hai.

### Brute force

Har camp se tree ghoomo aur har pair check karo. 30000 camps par ye 4.5 * 10^8 pairs hain.

### Optimal

Shart `dist ≤ min(r[u], r[v])` hai. Tree ka centroid lo aur `d` us se doori maano. Alag branches ke pairs me `dist = d[u] + d[v]`. Nodes ko reach se sort karo, badi pehle. Jab `u` padha jaata hai, har pehle wale node ki reach kam se kam `r[u]` hai, to sirf `d[v] ≤ r[u] - d[u]` check bachta hai: sorted list ya Fenwick tree ise gin leta hai. Ye ek hi branch ke pairs bhi ginta hai, to wahi ginti har branch par alag chalao aur ghatao. Phir centroid hatao aur har hissa solve karo. Har node O(log n) hisson me aata hai.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scout-whistle-pairs-forest-cam-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: sabse chhoti reach pehle sort karna, jisse badi reach check hoti hai aur wo pairs gin liye jaate hain jahan sirf ek taraf sunai deta hai.

**Do values ke minimum wali shart, usi value ke kram me process karne par, ek hi shart ban jaati hai.**
