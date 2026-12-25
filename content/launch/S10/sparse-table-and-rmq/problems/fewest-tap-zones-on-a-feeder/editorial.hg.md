## Samasya

**Har hisse ke liye kam se kam zones batao jinme voltage ka antar zyada se zyada D ho.**

```text
Input             Output
7 4 3             3
5 7 8 12 11 4 6   2
1 7               1
2 5               2
3 3
4 7
```

Hissa 1 se 7, 5 7 8, 12 11 aur 4 6 banta hai, teen zones.

## Samasya samjho

- Zone tab chalta hai jab uska maximum minus minimum zyada se zyada `D` ho.
- Zones pole `l` se naye shuru hote hain aur pole `r` par rukte hain.

> **Note:** Hisse ke zones poore feeder ke zones ko hisse tak kaat kar nahi milte.

## Hal tak pahuncho

### Example 1: wahi poles do alag shuruaat se kaate hue

D = 2 aur voltages 0, 2, 3, 5 lo. Pole 1 se zones 0 2 aur 3 5 hain. Pole 2 se zone 2 3 beech ke dono poles rakhta hai, to hissa 2 se 3 ko ek hi zone chahiye.

**Kyun ye example?** Isse dikhta hai ki hisse ki shuruaat har cut badal deti hai.

### Brute force

Har hisse par chalo aur zaroorat par naya zone kholo. Lambe hisson par ye 900 million steps hai.

### Optimal

Pehla zone jitna ho sake lamba rakhna kabhi bura nahi, kyunki chhota zone baaki ke liye zyada poles chhodta hai. To pole `i` se agla zone hamesha usi pole se shuru hota hai. Use max aur min ki sparse tables se, powers of two me utarte hue nikaalo. Phir har pole se `2^k` jumps kahan jaate hain, ye rakho. Query me bade se chhote jumps try karo aur jo `r` tak ya pehle pahunche use lo. Aakhri zone ke liye ek jodo.

## Code likho

Input padho, `fewestZones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-tap-zones-on-a-feeder-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: feeder ko ek baar kaat kar hisse ko chhoone wale zones ginna.

**Jab har position ka ek hi agla step ho, to powers of two chalna bacha dete hain.**
