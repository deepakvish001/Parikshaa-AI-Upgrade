## Samasya

**Do siron wale niyam se rakhe gaye k logon ki cost jodo.**

```text
Input              Output
8 4 2              17
9 7 8 5 6 2 10 4
```

Front group 9 aur 7 se, back group 10 aur 4 se shuru hota hai. 4 rakha jaata hai, phir 2 nazar me aakar rakha jaata hai, phir 6 aur 5.

## Samasya samjho

- Rakha gaya aadmi chala jaata hai, to dono groups maujooda line me gine jaate hain.
- Kam log bachein to dono groups sabko dhak lete hain, aur koi do baar nahi gina jaata.
- Total `10^11` tak ja sakta hai.

> **Note:** Barabari line me jagah se tay hoti hai, is se nahi ki pehle kaunsa group dekha.

## Hal tak pahuncho

### Example 1: ek chhoti line aur har sire par do log

Costs 6, 2, 9, 9, 1, 5 lo, `c = 2` aur `k = 3`. Nazar me 6, 2 aur 1, 5 hain: 1 rakho. Ab peeche 9 nazar aata hai, to 6, 2 aur 9, 5: 2 rakho. Aage agla 9 aata hai, to 6, 9 aur 9, 5: 5 rakho. Total 8.

**Kyun ye example?** Isme dono taraf se bharna aur dono pointers ka milna dikhta hai.

### Brute force

Har round me line ke dono sire scan karo, sabse sasta lo aur hata do. 10^5 rounds aur 10^5 tak logon ke saath ye karib 10^10 baar dekhna hai.

### Optimal

Ek round ek aadmi hataata hai aur zyada se zyada ek naya dikhata hai. To har sire ke liye `(cost, place)` ka min-heap rakho. Pointer `left` front heap ke agle aadmi par aur `right` back heap ke agle par hai. Har heap ko `c` tak bharo jab tak `left <= right`, taaki koi do baar na aaye. Jis heap ka top chhota ho wahan se hire karo; front heap ki har jagah back heap ki har jagah se aage hai, to barabar cost front ko milti hai.

## Code likho

Input padho, `hireCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shop-hire-helpers-both-run]]

Time complexity O((c + k) log c) hai aur extra space O(c) hai.

Aam galti: `left <= right` check bhool jaana, jisse ek aadmi dono heaps me aata hai aur do baar rakha jaata hai.

**Group ek-ek element se badle aur sabse chhota chahiye ho, to heap lo.**
