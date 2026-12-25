## Samasya

**Clockwise ghoomti beam jis kram me fielders se milti hai wo list do.**

```text
Input     Output
6         6 2 3 5 4 1
0 0 0 1
-3 0
0 5
2 2
0 -1
4 0
0 2
```

Beam upar se shuru hoti hai. Wahan fielders 6 aur 2 hain, 6 paas. Phir 3, 5, 4 aur 1.

## Samasya samjho

- Upar se clockwise pehle daayein jaata hai.
- Same direction: paas wala pehle, phir chhota number.
- Start ke theek peechhe wala fielder aadhe chakkar par milta hai.

> **Note:** Cross product `p.x·q.y − p.y·q.x` negative hota hai jab `q`, `p` se clockwise (180° se kam) ghooma ho.

## Hal tak pahuncho

### Example 1: chaaron taraf

Lamp (0,0), start (1,0), fielders (0,1), (0,-1), (-1,0). Beam daayein se shuru hoti hai. Fielder 2 neeche hai, uski turn value positive: hissa 0. Fielder 3 peechhe hai, turn 0 aur dot -1: hissa 1. Fielder 1 upar hai: hissa 1. Hisse 1 me cross((-1,0), (0,1)) = -1, to 3, 1 se pehle. Kram 2 3 1.

**Kyun ye example?** Isme start ke peechhe wali ray hai, jahan hisse galat hona aasaan hai.

### Brute force

Har fielder ko ek exact fraction banao jo angle ke saath badhe aur unhe sort karo. Ye sahi hai, par fractions slow hain.

### Optimal

Cross product do directions ko tabhi sahi kram deta hai jab unme 180° se kam farak ho. To pehle chakkar ko start se `[0°, 180°)` aur `[180°, 360°)` me baanto, `s` ke saath cross aur dot ke signs se. Ek hisse ke andar farak 180° se kam hai, to cross ka sign sachcha kram hai. Values 2·10^18 se neeche rehti hain aur 64 bits me aati hain.

## Code likho

Input padho, `sweepOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-floodlight-sweep-order-o-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `atan2` lagana: m karib 5·10^8 par directions (m, m−1) aur (m−1, m−2) ek hi double dete hain.

**Hisson me baanto, phir cross product ko faisla karne do.**
