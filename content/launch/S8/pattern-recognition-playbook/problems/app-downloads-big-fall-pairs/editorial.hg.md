## Samasya

**Dino ke wo pairs gino jahan pehla din baad wale se `d` se zyada upar ho.**

```text
Input         Output
6 2           7
9 4 7 5 8 1
```

Din `9 4 7 5 8 1` aur `d` = 2 me aise 7 pairs hain.

## Samasya samjho

- Pehla din pehle aana chahiye; kram matter karta hai.
- Farak `d` se strictly bada ho.
- Values dobara aa sakti hain.

> **Note:** 10^5 girte dino me lagbhag 5 billion pairs ban sakte hain.

## Hal tak pahuncho

### Example 1: ek girna, ek chadhna, phir girna

`5 2 6 1` aur `d` = 2 lo. Din 2 ki value 2 hai, pehle wala 5, 2 + 2 = 4 se upar hai, to ek fall. Din 3 ki value 6 hai, 8 se upar kuch nahi. Din 4 ki value 1 hai, 5 aur 6 dono 3 se upar hain, to do falls. Total 3.

**Kyun ye example?** Isse dikhta hai ki fall beech ke dino ko kood sakta hai aur har nayi value ke saath limit badalti hai.

### Brute force

Saare pairs check karo. 10^5 din par ye lagbhag 5 billion checks hain, bahut slow.

### Optimal

Ek baad wala din `j` dekho. Wo har us pehle din se jodi banata hai jiski value `a[j] + d` se upar hai. To dino par kram se chalo aur ab tak dekhi values ki tally rakho. 0 se 10^6 tak ki values par Fenwick tree batata hai kitni dekhi values `x` tak hain, aur ek value jodta hai, dono karib 20 steps me. `x` se upar wali ginti = dekhi hui ginti minus ye count. Ise jawab me jodo, phir aaj ki value daalo. Ginne ke baad hi daalo, taaki din khud se jodi na banaye. Sum ke liye 64 bit chahiye.

## Code likho

Input padho, `bigFalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:app-downloads-big-fall-pairs-run]]

Time complexity O(n log V), V = 10^6 hai aur extra space O(V) hai.

Aam galti: `a[j] + d - 1` tak ki values poochna, jisse theek `d` ka farak bhi gin liya jaata hai.

**Pehle aaye items me se limit se upar wale ginne ho, to prefix count batane wali tally lo.**
