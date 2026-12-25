## Samasya

**Belt ka wo sabse chhota hissa dhoondho jisme kam se kam k products m ya zyada baar hon.**

```text
Input         Output
6 2 2         4 2
5 4 7 4 7 9
```

Position 2 se 5 tak 4 7 4 7 hai. Wahan dono products do baar hain, aur koi chhota hissa ye nahi kar pata.

## Samasya samjho

- `code[i]` position `i` wale parcel ka product hai.
- Product tabhi kaam aata hai jab hisse me uske `m` parcels ho jayein.
- Ek product ke `m` se zyada parcels bhi ek hi product ginte hain.

> **Note:** Lamba hissa koi checkable product kabhi nahi khota, isliye do chalte ends wali window kaam karti hai.

## Hal tak pahuncho

### Example 1: ek bhara hua product

`k = 2`, `m = 2` aur belt 1 1 1 1 2 3 2 lo. Akela product 1 ek hi checkable product hai. Doosra tab banta hai jab right end aakhri parcel par pahunchta hai aur product 2 ke do parcels ho jaate hain. Phir left end 1 hatata hai jab tak do bache, aur hissa 1 1 2 3 2 ki length 5 hai.

**Kyun ye example?** Product 1 ke chaar parcels hain, phir bhi wo ek hi baar ginta hai. Ye bhi dikhta hai ki lagataar kai parcels bahar ja sakte hain.

### Brute force

Har start aur har length lo aur dobara gino. 100000 parcels par ye bahut slow hai.

### Optimal

Window ke andar har product ke parcels ki ginti rakho, aur `ready`, yaani `m` ya zyada wale products. Ginti theek `m` hone par `ready` badhao. Jab tak `ready` kam se kam `k` hai, window achhi hai: agar wo best se strictly chhoti hai to save karo, phir sabse left parcel hatao aur wo product theek `m` par tha to `ready` ghatao. Har parcel ek baar andar aata hai aur ek baar bahar jaata hai.

## Code likho

Input padho, `auditStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-belt-stretch-for-audi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `m` ya upar ke har parcel par `ready` badhana, jisse ek product kai baar ginta hai.

**Counter tabhi badlo jab ginti line paar kare.**
