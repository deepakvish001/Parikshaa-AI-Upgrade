## Samasya

**k readings ki har window me sorted padosiyon ka sabse chhota gap aur wo kitni baar aata hai, batao.**

```text
Input                  Output
7 4                    10 2
50 20 60 30 80 30 30   10 1
                       0 1
                       0 2
```

50, 20, 60, 30 ki sorted list 20, 30, 50, 60 hai, gaps 10, 20, 10. Jawab `10 2`.

## Samasya samjho

- Window sabse purani reading chhodti hai aur ek nayi leti hai.
- Barabar readings alag entries hain aur 0 ka gap deti hain.
- Do sabse paas wali readings sorted kram me padosi hoti hain, time me nahi.

> **Note:** k readings ke group me hamesha theek k − 1 gaps hote hain.

## Hal tak pahuncho

### Example 1: teen ki window

Readings 4, 10, 7, 7 aur k = 3. Pehli window sorted: 4, 7, 10, gaps 3 aur 3, to `3 2`. Phir 4 jaata hai aur 7 aata hai: 7, 7, 10, gaps 0 aur 3, to `0 1`.

**Kyun ye example?** Isme pehle ginti do hai, phir ek duplicate gap ko zero kar deta hai.

### Brute force

Har window ko naye sire se sort karo. k = 30000 aur 30000 windows me ye 10^10 se zyada steps hain.

### Optimal

Window ko multiset me aur gaps ko gap se count wale map me rakho. Jab `x`, `p` aur `s` ke beech jaata hai, gap `s - p` gayab hota hai aur `x - p` aur `s - x` aate hain. Value jaane par iska ulta. Map ki pehli key aur uska count jawab hai. Har step tay ginti ki entries badalta hai, to kul O(n log k).

## Code likho

Input padho, `closestReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closest-meter-readings-in-each-run]]

Time complexity O(n log k) hai aur extra space O(k) hai.

Aam galti: multiset se value dekar erase karna. Wo saari copies hata deta hai; sirf ek iterator erase karo.

**Padosiyon ke differences update rakho to minimum hamesha taiyaar hai.**
