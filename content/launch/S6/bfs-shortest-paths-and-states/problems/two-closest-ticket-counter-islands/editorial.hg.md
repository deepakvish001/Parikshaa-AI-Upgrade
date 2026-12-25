## Samasya

**Do alag counter islands ke beech ki sabse kam rides batao.**

```text
Input   Output
6 5 2   5
1 6
1 2
2 3
3 4
4 5
5 6
```

Counters chhe islands ki line ke dono siron par hain. Ek se doosre tak 5 rides lagti hain, aur koi aur pair nahi.

## Samasya samjho

- Sirf counter islands ki pairs matter karti hain, par raasta kisi bhi island se guzar sakta hai.
- Route dono taraf chalta hai.
- Ek counter ka matlab koi pair nahi, to jawab `-1` hai.

> **Note:** Sabse paas wale do counters ke shortest path par ek sire ke islands ek counter ke aur baaki doosre ke hote hain. Isliye us par koi route do owners ko jodta hai.

## Hal tak pahuncho

### Example 1: do counters wala ring

5 islands ka ring lo, counters 1 aur 3 par. Island 2 counter 1 ko milta hai. Island 4 counter 3 ko aur island 5 counter 1 ko. Route 2-3 se 2 milta hai aur route 4-5 se 3. Sabse chhota 2 hai.

**Kyun ye example?** Do routes dono owners ko jodte hain, aur unke totals alag hain.

### Brute force

Har counter se search karke sabse paas wala doosra dhoondo. 25000 counters aur 50000 islands par ye 1 billion se zyada steps hai.

### Optimal

Saare counters ek queue me doori 0 ke saath daalo, har ek apna owner. Naya island usse dhoondhne wale island ka owner copy karta hai, to `d` sabse paas wale counter tak ki doori hai. Phir har route dekho. Sire alag owners ke hon to `d[u] + 1 + d[v]` do counters ke beech ka asli raasta hai. Sabse chhota value jawab hai.

## Code likho

Input padho, `closestCounters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-closest-ticket-counter-isl-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: do owners ko jodne wale pehle route par hi search rok dena. Baad me dekha gaya route ek ride chhota ho sakta hai.

**Saare sources ko ek baar phailne do, phir unke beech ke borders parkho.**
