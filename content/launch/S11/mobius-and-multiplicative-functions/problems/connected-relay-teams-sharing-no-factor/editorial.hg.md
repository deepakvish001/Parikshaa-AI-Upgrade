## Samasya

**Wo connected station sets gino jinke codes ka gcd theek 1 hai.**

```text
Input   Output
3       2
2 4 3
1 2
2 3
```

Path 2, 4, 3 ke 6 connected sets hain. Teen 2 se divide hone wale codes ke andar hain aur ek 3 wale ke andar, to 6 - 3 - 1 = 2.

## Samasya samjho

- Team apni hi cables se judi honi chahiye.
- Gcd team ke saare codes par hai.
- Ek station bhi team hai.

> **Note:** Cables kisi bhi order aur direction me aati hain.

## Hal tak pahuncho

### Example 1: ek divisor ka ek forest

Centre code 5 aur code 6 ke teen leaves wala star lo. d = 1 par 8 + 3 = 11 connected sets hain. d = 2 par sirf teen leaves bachte hain, har ek akela, to 3. d = 3 par bhi 3, aur d = 6 par 3, mu = +1. Jawab 11 - 3 - 3 + 3 = 8.

**Kyun ye example?** Isse dikhta hai ki d ka forest kai tukdon me ho sakta hai.

### Brute force

Saare 2^n sets try karo. Lagbhag 20 stations ke baad namumkin.

### Optimal

Set ka gcd 1 tab hai jab saare codes ko divide karne wale d par mu(d) ka sum 1 ho. To har squarefree d ke liye d se divide hone wali stations ke connected sets gino. Tree ko root karo; set ko uski top station se pehchano, uske paas har rakhe gaye child ke (1 + ways) ka product hota hai. Har station sirf apne squarefree divisors me aati hai, to total kaam kam hai.

## Code likho

Input padho, `countTeams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:connected-relay-teams-sharing-run]]

Time complexity O(n · 64 + V log V) hai aur extra space O(n · 64) hai.

Aam galti: Chhote number ko parent maan lena, ya har d ke liye poora tree chalna.

**"Sab d se divide" gino, sirf unhi vertices par jao, phir mu se weight karo.**
