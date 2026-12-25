## Samasya

**Har wo junction batao jahan se har drive ko khatam hona hi hai.**

```text
Input   Output
6 7     3
1 2     4 5 6
2 3
3 1
3 4
4 5
6 4
6 5
```

Junction 5 dead end hai, to safe hai. Junction 4 sirf 5 jaata hai, aur junction 6 sirf 4 aur 5, to dono safe hain. Junction 1, 2 aur 3 ek loop banate hain.

## Samasya samjho

- Track `u v` sirf `u` se `v` ki taraf chalta hai.
- Safe ka matlab hai ki har chunav khatam hota hai. Ek bhi kabhi na khatam hone wala chunav junction ko unsafe bana deta hai.
- Jis junction se koi track nahi nikalta wo safe hai.

> **Note:** Bahar nikalne ka ek raasta mat dhoondho. Track driver chunta hai, isliye junction ka har track safety tak le jaana chahiye.

## Hal tak pahuncho

### Example 1: side exit wala ek loop

Tracks 1 se 2, 2 se 3, 3 se 2 aur 1 se 4 lo. Junction 4 dead end hai, to safe hai. Junction 1 ka ek track 4 jaata hai, par doosra 2 jaata hai, aur 2 aur 3 hamesha ghoomte hain. Sirf junction 4 safe hai.

**Kyun ye example?** Isse dikhta hai ki jab tak koi doosra track loop me le jaata hai, safe exit kaam nahi aata.

### Brute force

Har wo junction mark karo jiske saare tracks marked junction par jaate hain, aur tab tak round chalao jab tak kuch na badle. Ek lambi line me har round sirf ek junction mark hota hai, to 50000 rounds karib 2.5 billion checks lete hain.

### Optimal

Junction safe tabhi hai jab usse nikalne wale saare track safe junction par jaayen. Isliye har junction ke leaving tracks gino. Count 0 wale saare junction queue me daalo. Ek junction nikalo aur usme aane wale tracks ulte chalo: har source ka count ghatao. Count 0 hote hi us junction ko queue me daalo. Loop wale junction, aur loop tak pahunch sakne wale junction, kabhi 0 nahi hote. Safe wahi hain jinka count 0 hai, `1` se `n` tak padho, to sort karne ki zaroorat nahi.

## Code likho

Input padho, `safeJunctions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-junctions-where-engine-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: un junction se chheelna jinme koi track nahi aata. Wo alag sawaal ka jawab hai: kaun se junction tak koi loop nahi pahunchta.

**Jab node apne saare agle nodes par nirbhar ho, to reversed graph ko dead ends se chheelo.**
