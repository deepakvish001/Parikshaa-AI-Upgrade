## Samasya

**Ek dead hisse ke dono sire kam button tests me dhoondho.**

```text
Input      Output
20 5 8 6   8 13
```

Sample 1 me probes beds 1, 6, 11 aur 16 hain, aur sirf bed 11 dead hai. To pehla dead bed 6 aur 11 ke beech hai, aur aakhri 11 aur 16 ke beech. Do binary search 8 aur 13 dete hain.

## Samasya samjho

- Hissa bed n se bed 1 par ja sakta hai.
- Wahi L dead aur chalne wale dono hisson ki had hai.
- Limit tight hai: bed-bed chalne ki jagah nahi.

> **Note:** L ke step wala probe kisi hisse ke upar se kood nahi sakta, to probes me dono tarah ke jawab milte hain.

## Hal tak pahuncho

### Example 1: aakhir ke paar jaata hissa

12 beds, L 3 aur dead beds 11, 12, 1, 2 lo. Probes 1, 4, 7 aur 10 hain. Sirf bed 1 dead hai. 10 se 1 wala badlav 3 ke gap me hai aur bed 11 deta hai. 1 se 4 wala badlav bed 2 deta hai.

**Kyun ye example?** Ek badlav aakhri probe aur pehle probe ke beech hai, jise line jaisa program kabhi nahi dekhta.

### Brute force

Har bed test karo. Isme n tests lagte hain, ek billion tak.

### Optimal

Beds 1, 1 + L, 1 + 2L aur aage test karo, yaani ceil(n / L) tests. Padosi probes ke gaps, wrap wala bhi, L se bade nahi. Dono hisson me kam se kam L beds hain, to ek probe dead aur ek chalta hai. Wo padosi jodi dhoondho jo chalte se dead hoti hai: pehla dead bed chalte probe ke baad aur dead probe tak hai. Doori par binary search karo, positions modulo n lo. Dead se chalte wale badlav ke liye bhi yahi karo. Har search me zyada se zyada ceil(log2 L) tests.

## Code likho

Input padho, `findDead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dead-call-buttons-in-ring-ward-run]]

Time complexity O(n / L + log L) hai aur extra space O(n / L) hai.

Aam galti: probes ko sirf number ke kram me compare karna, wrap wali jodi chhod dena.

**Pehle probes itne paas rakho ki kuch chhip na sake, phir har badlav binary search karo.**
