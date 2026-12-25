## Samasya

**Orders raaste band karte hain aur baad me khatam hote hain. Har event ke baad kam se kam ek khule order wali naharon ki kul lambai print karo.**

```text
Input       Output
6 4         5
1 1 2 2 3   10
4 7 2 3 5   5
1 4 5       18
1 6 3
2 1
1 4 6
```

Orders pehle 5 m, phir kul 10 m band karte hain. Order 1 khatam hone par 5 m bachte hain. Order 3 ek nahar par order 2 se overlap karta hai, jo ek hi baar gini jaati hai, to 18.

## Samasya samjho

- `length[i]` junction `i` se `parent[i]` wali nahar ki hai.
- Order ka number sirf `1 a b` events me gina jaata hai.
- Kai orders ke neeche wali nahar ek hi baar gini jaati hai.

> **Note:** Order naharein band karta hai, junctions nahi, isliye sabse upar wale junction ki upar wali nahar usme nahi hai.

## Hal tak pahuncho

### Example 1: ek nahar par do orders

Junctions 1, 2, 3 ek line me lo, lambai 10 aur 3. Order 1, 1 se 3 cover karta hai, total 13. Order 2, 1 se 2 cover karta hai. Order 1 khatam karne par order 2 wali nahar bachti hai, to total 10 hai, 0 nahi.

**Kyun ye example?** Isse dikhta hai ki haan ya na wala nishaan kaafi nahi: cover karne wale orders ki ginti chahiye.

### Brute force

Har event ke baad saare khule orders ki naharein ek set me daalo. Hazaron lambe orders ke saath ye arabon steps hai.

### Optimal

Naharon ko aise number do ki har heavy chain lagataar ho; nahar ko uske neeche wale junction ka number milta hai. Tab har raasta kuch ranges hai. Sawaal banta hai: ranges jodo, pehle jodi hui ranges hatao, aur covered weight batao. Segment tree ye karta hai. Har node me cover rehta hai, yaani us node par rakhi gayi kitni ranges poore node ko dhakti hain. cover positive ho to node ki value uski poori lambai hai, warna dono children ka jod. Removal theek unhi nodes ko chhoota hai jinhe uske addition ne chhua tha, isliye count neeche le jaane ki zaroorat nahi. Jawab root ki value hai.

## Code likho

Input padho, `closedLength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dry-canal-length-under-repair-run]]

Time complexity O(n + q log² n) hai aur extra space O(n + q) hai.

Aam galti: ginti ki jagah band ya khula store karna.

**Jab hatayi jaane wali ranges pehle jodi hui hon, to union lambai ke liye har node par cover gino aur push down mat karo.**
