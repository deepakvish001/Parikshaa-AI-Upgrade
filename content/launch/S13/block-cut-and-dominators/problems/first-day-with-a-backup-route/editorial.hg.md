## Samasya

**Har pair ke liye wo pehla din dhoondho jab uske paas do aise routes hon jinke beech me koi common station na ho.**

```text
Input   Output
5 6 3   3
1 2     6
2 3     6
3 1
3 4
4 5
5 2
1 2
3 5
1 4
```

Day 3 loop 1, 2, 3 band karta hai, to pehla jawab 3 hai. Day 6 loop 2, 3, 4, 5 band karta hai, jo pehle loop ke saath track 2-3 share karta hai. Uske baad har pair ke paas backup route hai.

## Samasya samjho

- Do routes beech me koi station share nahi kar sakte, aur ye track share na karne se zyada sakht hai.
- Seedha track do routes me se ek ho sakta hai.
- Tracks kabhi band nahi hote, to backup route hamesha rehta hai.

> **Note:** Ek track share karne wale do loops ek group hain. Sirf ek station share karne wale do loops alag rehte hain.

## Hal tak pahuncho

### Example 1: ek common station wale do loops

Loops 1, 2, 3 aur 3, 4, 5 lo. Stations 1 aur 5 ke chaar routes hain, aur sab station 3 se guzarte hain. To 1 aur 5 ka jawab -1 hai, jab tak 2-4 jaisa track na khule.

**Kyun ye example?** Yahan koi akela track 1 aur 5 ko alag nahi karta, par station 3 karta hai.

### Brute force

Har din ke baad stations band karke har sawaal test karo. 45000 din aur 20000 sawaalon par ye kabhi khatam nahi hoga.

### Optimal

Alag hisson ko jodne wale tracks ek forest banate hain. Koi bhi aur track apne forest path ke saath loop band karta hai, aur us path ke saare track groups ek ho jaate hain. Group ek juda hua tukda hai, to uske top se agle group par kudo. Pehle ke alawa har jump ek merge par khatam hota hai, to jumps kam hain. Pair poochhta hai ki uske path ka pehla aur aakhri track ek group me kab aaye.

## Code likho

Input padho, `firstBackupDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-day-with-a-backup-route-run]]

Time complexity O((n + m + q) log n) hai aur extra space O(n + m + q) hai.

Aam galti: tracks ki jagah stations ke groups banana. Ek station kai groups me ho sakta hai.

**Biconnected groups edges ke groups hain, aur naya edge poore tree path ko baandh deta hai.**
