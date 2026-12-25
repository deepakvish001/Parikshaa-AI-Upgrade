## Samasya

**Saare leaks band karo taaki total gavayi steam sabse kam ho.**

```text
Input   Output
3 5     37
3 1
6 4
10 2
```

Robot 5 par hai aur 6, phir 10, phir 3 ko minute 2, 7 aur 15 par band karta hai. Nuksaan 8 + 14 + 15 = 37.

## Samasya samjho

- Leak minute 0 se apne sealing minute ke khatam hone tak gavata hai.
- Khula leak paar nahi kar sakte; pahunchte hi band hota hai.
- Sirf band karne ka order matter karta hai.

> **Note:** Khula leak paar nahi ho sakta, isliye band leaks hamesha padosiyon ka ek block hote hain.

## Hal tak pahuncho

### Example 1: dono taraf do leaks

Start 4, leak 2 par loss 1 aur leak 5 par loss 3. Pehle daayen: daaya leak minute 2 par band, 6 gaya, phir 3 metre aur 1 minute me baaya minute 6 par, 6 gaya. Total 12. Pehle baayen: minute 3 par 3 gaya, phir minute 7 par 21. Total 24.

**Kyun ye example?** Bhaari leak pehle band karna chahiye chahe wo zyada paas na ho.

### Brute force

Har allowed order try karo: har step par baayen ya daayen ke agle khule leak par jao. Orders har leak ke saath double hote hain, 1000 ke liye bekaar.

### Optimal

Band leaks padosiyon ka block hote hain aur robot uske ek sire par. Shuruaat sirf start ke bagal wale leak se ho sakti hai. Ghadi yaad rakhne ke bajaye har move ki cost turant lo: t minute ki move me block ke bahar ka har leak t guna apna loss gavata hai. To state (block, side) hai. Block ko baayen ya daayen padosi tak badhao aur chalne ka time plus sealing minute, guna khule total loss, jodo. Block length ke kram me karo, do arrays kaafi hain.

## Code likho

Input padho, `leastSteam` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:steam-leaks-robot-sealing-minu-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: sealing minute ka loss chhod dena, ya sirf ek taraf ke leaks ka loss lagana.

**Jab intezaar sab bache hue ko mehenga pade, to har move par hi cost bhar do.**
