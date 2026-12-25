## Samasya

**One-way ring par auto booking system chalao aur har command ka jawab do.**

```text
Input        Output
10 3 8 4     BOOKED 1 1 30 1
1 7 8        BOOKED 2 1 105 4
BOOK 0 2 5   BUSY 2 11
BOOK 1 5 2   2 135
WHERE 2 1
EARN 1
```

Auto 1 stop 2 par sabse pehle pahunchta hai aur minute 4 tak busy hai, phir stop 5 par free. Agla rider stop 5 par hai, to auto 1 minute 4 par pickup kar sakta hai, dono free autos se pehle. Ye ride 10 se 1 wala link use karti hai, to uske 7 links me har ek 15 ka hai.

## Samasya samjho

- Drive hamesha ring par aage ki taraf hota hai.
- Busy auto book ho sakta hai; wo apne aakhri drop se chalta hai.
- Chunav pickup minute se, phir free minute se, phir number se.
- `from > to` wali ride 15 per link, baaki 10.

> **Note:** Auto ke baare me bas itna chahiye ki wo kahan aur kab free hoga. Do commands ke beech kuch karne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: busy auto jeet jaata hai

8 stops, `t = 10` aur rider stop 3 par: stop 4 wala free auto 7 link chalega, pickup 17. Jo auto minute 12 par stop 2 par kisi ko utaarega, wo 13 par pickup karta hai.

**Kyun ye example?** Isse dikhta hai ki na "abhi free hai" se faisla hota hai, na "paas dikhta hai" se.

### Brute force

Clock rakho aur har auto ke free hone tak minute-minute aage badhao. 10^9 tak ke times ke saath ye khatam nahi hota.

### Optimal

Har auto ka free minute, free stop, kamai aur ride count rakho. Booking me pehle errors check karo, phir saare autos dekho: pickup `max(t, free) + (from - stop + S) % S` hai. `t + W` ke baad wale pickup chhodo, aur sabse chhota (pickup, free, number) lo. Chune hue auto ko update karo: free minute `pickup + ride`, stop `to`. Ek fare 15 million tak ho sakta hai, to kamai ko 64 bits chahiye.

## Code likho

Ek `AutoStand` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-ring-auto-booking-run]]

Time complexity O(q · K) hai aur extra space O(K) hai.

Aam galti: busy autos ko chhod dena, ya drive ko `t` me jodna jab auto baad me free hota hai.

**Time me chalne ke bajaye ye rakho ki cheez kab khatam hogi.**
