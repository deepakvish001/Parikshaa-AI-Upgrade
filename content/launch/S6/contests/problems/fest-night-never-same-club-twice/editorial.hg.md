## Samasya

**Sabse tez raasta dhundho jisme lagataar do lanes kabhi ek club ki na hon.**

```text
Input      Output
4 5        7
1 2 2 1
2 4 2 1
2 3 1 2
3 4 4 1
1 4 10 3
```

Sabse chhota raasta club 1 do baar leta hai, to stall 3 se ghoom kar jaana padta hai aur 7 minute lagte hain.

## Samasya samjho

- Niyam sirf un do lanes ko dekhta hai jo ek ke baad ek aati hain.
- Raasta ek stall par kai baar aa sakta hai, to wapas mudna kaam aa sakta hai.
- Time 2^31 − 1 se bada ho sakta hai.

> **Note:** Aage kya kar sakte ho, ye is par hai ki kahan ho aur abhi kaunsa club use kiya.

## Hal tak pahuncho

### Example 1: slow arrival jo kaam aata hai

Meera ek stall par 3 minute me club 5 se, 4 minute me phir club 5 se, aur 9 minute me club 8 se pahunch sakti hai. Aage ki ek hi lane club 5 ki hai. Uske liye 3 aur 4 minute wale arrivals bekaar hain, aur 9 minute wala hi lena padta hai.

**Kyun ye example?** Isse dikhta hai ki rakhne layak doosra arrival second fastest nahi, balki doosre club wala sabse tez hai.

### Brute force

Har stall aur club ka ek state sahi hai. Par 25000 lanes wale stall par 25000 clubs se aaya ja sakta hai, aur har state har lane dobara dekhta hai: crore se zyada checks.

### Optimal

Ek stall par sabse tez arrival lo, club p se. Wo club p ki lanes chhod kar har lane par aage ja sakta hai. Phir p ke alawa kisi club se sabse tez arrival lo. Wo club p ki lanes cover karta hai, aur wahan chhode gaye kisi bhi arrival se dheema nahi. To do arrivals kaafi hain. Time, stall aur club par Dijkstra chalao. Entry chhod do agar stall do baar khul chuka hai, ya ek baar usi club se. Har lane har sire se zyada se zyada do baar dekhi jaati hai.

## Code likho

Input padho, `quickestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-night-never-same-club-twi-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: plain Dijkstra ki tarah pehle arrival ke baad stall ko done maan lena.

**Jab niyam aakhri step par nirbhar ho, to alag aakhri step wale do best answers rakho.**
