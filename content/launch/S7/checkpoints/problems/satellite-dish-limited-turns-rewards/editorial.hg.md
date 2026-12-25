## Samasya

**Har ghante dish kahan ho ye chuno, fuel ke andar, taaki sabse zyada mile.**

```text
Input   Output
4 2     19
5 0 0
0 0 9
0 8 0
6 0 0
```

Plan planet 0 par 5 leta hai, planet 1 par 0 aur 8, aur wapas 0 par 6. 2 units lagte hain aur 19 milta hai.

## Samasya samjho

- Dish ghante 1 se pehle planet 0 par hai.
- Ghoomna ghante ke shuru me hota hai aur doori jitna kharcha hai.
- Bacha hua fuel kuch kaam ka nahi.

> **Note:** 0 se 2 ka kharcha 2 hai, beech se hokar jaane jitna hi, to beech wala planet achha padaav hai.

## Hal tak pahuncho

### Example 1: do ghante aur ek unit fuel

k barabar 1 aur ghante 1 5 9 aur 1 5 9 lo. Planet 2 ke liye 2 units chahiye, to wo pahunch se bahar hai. Ghante 1 se pehle planet 1 par jao to 5 aur 5, total 10. Ruke raho to 2.

**Kyun ye example?** Kaunse planet mumkin hain ye reward nahi, fuel tay karta hai.

### Brute force

Har ghante teeno planets try karo aur zyada fuel wale plans phenko. Ye 3 ki power n plans hain, 10000 ghanton ke liye namumkin.

### Optimal

Ghante ke baad sirf ye matter karta hai ki dish kahan hai aur kitna fuel gaya. Har aise jode ka best total rakho. Agle ghante planet p, kisi bhi q se doori ka fuel dekar aa sakta hai. Is ghante ka reward jodo. Sirf pichhle ghante ki table chahiye. Jawab aakhri table ki sabse badi value hai.

## Code likho

Input padho, `mostData` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:satellite-dish-limited-turns-r-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: dish ko muft me kahin se bhi shuru karne dena, ya fuel ke bajaye turns ginna.

**Limited resource state ki ek aur dimension ban jaata hai.**
