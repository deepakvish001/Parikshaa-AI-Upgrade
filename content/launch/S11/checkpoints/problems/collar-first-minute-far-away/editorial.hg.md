## Samasya

**Wo pehla minute dhoondo jab roz ka ek hi raasta dohrane wala janwar shuru se kam se kam `d` door ho.**

```text
Input   Output
5       7
EENW
```

Din `EENW` (1, 1) par khatam hota hai. Pehle din doori zyada se zyada 3 hai. Doosre din har point (1, 1) se khisak jaata hai, aur position 3 sabse pehle 5 tak pahunchti hai, yaani minute 7.

## Samasya samjho

- Minute `k·n + j` ki position, minute `j` ki position plus ek din ke shift ka `k` guna hai.
- Din shuru par hi khatam ho aur pehla din `d` se neeche rahe, to alarm kabhi nahi bajta.
- Minute 10^14 ke aas-paas ho sakta hai.

> **Note:** Doori samay ke saath hamesha nahi badhti, isliye minute par binary search nahi kar sakte.

## Hal tak pahuncho

### Example 1: lamba chakkar aur chhota drift

`d = 6` aur `EEEEEWWWWN` lo, jo (1, 1) par khatam hota hai. Position 5 pehle din (5, 0) par hai, doori 5. Doosre din wo (6, 1) par hai, doori 7. Position 4, jo (4, 0) par hai, doosre din 6 tak pahunchti hai aur pehle aati hai, minute 14 par.

**Kyun ye example?** Doosra din (2, 2) par khatam hota hai, doori sirf 4, phir bhi alarm usi din baja.

### Brute force

Minute-dar-minute chalo. Roz 1 ke drift aur 10^5 letters par ye karib 10^14 steps hain.

### Optimal

Pehle ek din chalo aur alarm baje to ruk jao. Din ka shift zero ho to jawab -1. Warna ek position `j` pakdo. `k` din baad uski doori `k` ki do lines ke absolute values ka jod hai, isliye convex hai. `k = 0` par wo `d` se neeche hai, to `d` se neeche wale `k` 0 se shuru hone wala ek hi hissa hain, aur uske baad alarm ki shart hamesha sach hai. Pehla aisa `k` binary search se nikaalo aur sabse chhota `k·n + j` rakho.

## Code likho

Input padho, `firstFarMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:collar-first-minute-far-away-run]]

Time complexity O(n log d) hai aur extra space O(n) hai.

Aam galti: Kaunsa din matter karta hai, ye sirf dinon ke ant dekhkar tay karna.

**Jab pattern shift ke saath dohraaye, to pattern ki ek position ko saare repeats me dekho.**
