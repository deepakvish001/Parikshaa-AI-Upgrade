## Samasya

**Har notification event ke baad un apps ka unread total print karo jo muted nahi hain.**

```text
Input   Output
2 6     1
P 1     2
P 2     1
M 1     1
P 1     3
M 1     1
R 1
```

Do pings se 1 aur 2 aata hai. App 1 mute karne par badge 1 ho jaata hai. Uska agla ping chhupa rehta hai, aur unmute par 3 dikhta hai. App 1 read karne par 1 bachta hai.

## Samasya samjho

- Har app ki do baatein hain: unread count aur muted hai ya nahi.
- Mute chhupata hai, mitata nahi.
- Har event ki apni output line chahiye.

> **Note:** 100000 events me saari lines ek saath print karo, har line par flush mat karo.

## Hal tak pahuncho

### Example 1: ek app jiske beech me mute aata hai

Ek app par `P 1`, phir `M 1`, `P 1`, `M 1`. Badge 1, phir 0, phir 0, phir 2 dikhata hai.

**Kyun ye example?** Doosra notification tab aata hai jab app muted hai, aur log isi case ko bhoolte hain.

### Brute force

Har event ke baad saare apps dekho aur jo muted nahi unke unread jodo. 100000 apps aur 100000 events me ye 10 billion steps hain, to sirf chhote tests pass honge. Time kam ho to pehle yahi submit karo, phir behtar banao.

### Optimal

Total sirf chhue gaye app se badal sakta hai. Uska purana hissa hatao (muted ho to 0), event lagao, phir naya hissa jodo. Har event me bas kuch steps lagte hain.

## Code likho

Input padho, `badgeTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:app-notification-badge-total-run]]

Time complexity O(k + q) hai aur extra space O(k) hai.

Aam galti: har event type ke andar total haath se badalna. Ek mute case bhoole to aage ke saare numbers galat.

**Jab ek cheez badle, to total ko sirf usi cheez se theek karo.**
