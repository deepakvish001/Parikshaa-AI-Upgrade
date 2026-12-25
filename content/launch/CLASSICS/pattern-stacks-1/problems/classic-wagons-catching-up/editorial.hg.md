## Samasya

**Batao har wagon pehli baar apne aage wale tak kab pahunchta hai.**

```text
Input   Output
4       1.000000 2.500000 -1 -1
1 6
3 4
8 2
10 3
```

Pehla wagon doosre ke paas aata hai aur 1 second me milta hai. Doosra teesre se 2.5 seconds me milta hai. Teesra chauthe se dheema hai, aur chautha sabse aage hai.

## Samasya samjho

- Kisi wagon par sirf aage wale wagons ka asar hota hai.
- Juda hua group apne aage wale wagon ki tarah chalta hai.
- Wagon ka jawab wo time hai jab wo pehli baar apne padosi ko chhoota hai, group tab kahin bhi ho.

> **Note:** Positions peeche se aage sorted di gayi hain, to sorting ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek padosi jo dheema ho jaata hai

Positions 1, 10, 12 aur speeds 5, 9, 1 lo. Beech wala aage wale se 0.25 seconds me milta hai. Peeche wala uske baad hi beech wale tak pahunch sakta hai, to wo asal me aage wale ka peecha kar raha hai: (12 - 1) / 4 = 2.75 seconds.

**Kyun ye example?** Peeche wala shuru me apne padosi se dheema hai, phir bhi us tak pahunchta hai.

### Brute force

Paas wale groups me sabse pehli coupling dhoondo, jodo, aur dohrao. Ye n rounds me n checks hai, worst case me karib 10^9 steps.

### Optimal

Aage se wagons lo. Jinse takkar ho sakti hai unka stack rakho. Naye wagon ke liye top ko tab tak pop karo jab tak wo dheema nahi, ya milne ka time top ke judne ke time se pehle nahi, kyunki tab tak wo aage wale ka hissa ban chuka hai. Jo top bachta hai wahi jawab deta hai. Har wagon ek hi baar pop hota hai.

## Code likho

Input padho, `couplingTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-wagons-catching-up-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf agle wagon ko dekhna, ya bhool jaana ki wo pehle hi jud chuka ho sakta hai.

**Jo wagon tumhare pahunchne se pehle jud gaya, wo tumhe dikhta hi nahi.**
