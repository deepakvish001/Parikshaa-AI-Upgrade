## Samasya

**Settings ko sabse kam kul kharche me aise badlo ki wo east ki taraf ya neeche kabhi na girein.**

```text
Input   Output
2 3     7
1 4 3
1 1 4
3 3 1
2 2 3
```

Level 1 par 4 ke baad 3 aata hai aur uske neeche 1 hai. Dono levels par alarm 2 ko 3 karne ka kharcha 3 aur 4 hai, kul 7.

## Samasya samjho

- Setting upar ya neeche ja sakti hai, aur har unit ka apna kharcha hai.
- Dono rules ek saath lagte hain, isliye levels aur columns ko baari baari theek nahi kar sakte.
- Kharcha karib 8 · 10^12 tak ja sakta hai.

> **Note:** Aisa ek sabse sasta jawab hamesha hota hai jo sirf purani settings use kare.

## Hal tak pahuncho

### Example 1: teen alarms ka ek level

5, 1, 2 lo, har ek ka kharcha 1. Purani values 1, 2, 5 hain. Pehle sirf 2 aur 5 allow karo: "koi high nahi" me ek alarm, 5, galat side par hai, aur "sab high" me do. To teeno 2 ya kam par khatm hote hain. Phir sirf 1 aur 2 allow karo: "sab high" me sirf 1 galat hai. Sab 2 par aate hain, aur kharcha 3 + 1 + 0 = 4 hai.

**Kyun ye example?** Har round sirf ye poochhta hai ki alarm kis taraf khatm hoga, theek kahan ye nahi.

### Brute force

Saari settings try karna exponential hai. 80000 values me har ek ke liye 80000 alarms par alag cut 6 · 10^9 se zyada steps leta hai.

### Optimal

Beech ki do paas-paas ki purani values ko hi choices maano. Do values wala sabse sasta jawab ye bhi batata hai ki har final setting is pair ke kis taraf ho sakti hai. Low alarms har level ka pehla hissa hain, jo upar wale level se kabhi lamba nahi hota. Aakhri level se upar chalo, har cut ke liye galat side ke kharche jodo, aur neeche wale level ka running minimum rakho. Phir low alarms ko values ke chhote half ke saath aur high ko bade half ke saath solve karo. Har round me alarm ek hi group me hota hai, aur karib 17 rounds hain.

## Code likho

Input padho, `leastCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gas-alarm-wall-settings-run]]

Time complexity O(rc · log(rc)) hai aur extra space O(rc) hai.

Aam galti: har level ka cut akele chunna; tab neeche wale levels ko bahut kharcha dena pad sakta hai.

**Agar do paas ki values side bata deti hain, to saare jawab ek saath search karo.**
