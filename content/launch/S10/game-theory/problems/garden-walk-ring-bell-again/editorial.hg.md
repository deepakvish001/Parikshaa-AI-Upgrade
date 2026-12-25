## Samasya

**Har jagah ko pehle chalne wale bachche ke liye W, L ya D do.**

```text
Input   Output
5 6     WLLDD
00100
1 2
2 3
4 3
4 5
5 5
5 3
```

Jagah 3 ghanti wala dead end hai, jisse jagah 2 haarti hai aur jagah 1 jeetti hai, jabki 4 aur 5 hamesha loop kar sakti hain.

## Samasya samjho

- Ek raasta ek move hai, aur wo usi jagah par laut sakta hai.
- Ghanti chalne wale ko ek aur move deti hai, naya token nahi.
- `D` matlab koi ant pakka nahi kar sakta.

> **Note:** Ghanti wale dead end par pahunchna bura hai: phir chalna hai aur chal nahi sakte.

## Hal tak pahuncho

### Example 1: ek chhoti chain

Chain 1 se 2 se 3 lo jisme ghanti sirf 3 par hai. Jagah 3 L hai. 2 se move ghanti bajata hai, wahi bachcha 3 par chalta hai aur haarta hai, to 2 L hai. 1 se move 2 par jaata hai, bina ghanti, to doosra bachcha L jagah par hai. To 1 W hai.

**Kyun ye example?** Wahi dead end ghanti ke hisaab se madad ya nuksaan karta hai.

### Brute force

Saari jagahon par baar baar ghoomkar jo exits se tay ho use tay karo. Lambi chain par har round ek jagah tay karta hai, karib 2.5 guna 10^9 steps.

### Optimal

Dead ends L hain. Queue se tay jagahein lo aur unme aane wale raaste dekho. Ghanti wali v par baari bani rehti hai, to v ka W hona shuruaat ke liye achha hai. Bina ghanti ke v ka L hona achha hai. Achha raasta shuruaat ko turant W banata hai. Warna uske exits ki ginti ghatao; zero par saare exits bure hain to wo L. Har raasta ek baar chalta hai. Jo kabhi nahi pahunchi wo D hai.

## Code likho

Input padho, `judgeSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-walk-ring-bell-again-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har move par result palatna aur bhoolna ki ghanti palatne nahi deti.

**Game graph ko ant se solve karo, aur raaste ko batane do ki agli baari kiski hai.**
