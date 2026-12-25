## Samasya

**One-way ring par auto booking system chalao aur har command ka jawab do.**

```text
Input        Output
10 3 5 4     BOOKED 1 1 51 2
1 4 8        BOOKED 2 2 51 3
BOOK 0 3 9   BUSY 9 8
BOOK 1 6 2   1 51
WHERE 2 1
EARN 1
```

Auto 1 aur 3, 5 minute ke andar stop 3 pahunch sakte hain; auto 1 paas hai. Wo minute 8 tak busy rehta hai, to doosri ride auto 2 ko milti hai, jo 2 link chalta hai.

## Samasya samjho

- Drive hamesha ring par aage ki taraf hota hai.
- Auto usi minute me phir free hai jisme wo rider ko utaarta hai.
- Chunav drive se, phir kamai se, phir number se.

> **Note:** Auto use ho sakta hai ya nahi, ye sirf ek cheez tay karti hai: wo minute jab wo free hota hai. Do commands ke beech kuch karne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: jo auto sabse paas dikhta hai wahi sabse door hai

8 stops, rider stop 3 par aur auto stop 4 par: use 4, 5, ..., 8, 1, 2, 3 jaana padega, yaani 7 minute. Stop 1 wale auto ko sirf 2 lagte hain.

**Kyun ye example?** Isse dikhta hai ki distance ki ek disha hai.

### Brute force

Clock rakho aur har auto ka busy time minute-minute ghatao. 10^9 tak ke times ke saath ye khatam nahi hota.

### Optimal

Har auto ka free minute, stop, kamai aur ride count rakho. Booking me pehle errors check karo, phir saare autos dekho, busy aur door wale chhodo, aur sabse chhota (drive, kamai, number) lo. Drive `(from - stop + S) % S` hai. Chune hue auto ko turant update karo.

## Code likho

Ek `AutoStand` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-ring-auto-booking-run]]

Time complexity O(q · K) hai aur extra space O(K) hai.

Aam galti: chhota wala raasta lena, ya `<` likhna jahan theek `t` par free hua auto bhi ginna hai.

**Time me chalne ke bajaye ye rakho ki cheez kab khatam hogi.**
