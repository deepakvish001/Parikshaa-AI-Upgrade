## Samasya

**Do cards ka sabse bada shared score aur us score wali jodiyon ki ginti batao.**

```text
Input     Output
4 3       7 3
5 3 4
1 6 7 6
```

Cards 1, 6, 7 aur 6 hain. Exhibits 1 aur 2 wale set ke 7 marks hain aur wo teen cards par hai, jinse 3 teams banti hain.

## Samasya samjho

- Team ko sirf un stamps ka score milta hai jo dono cards par hain.
- Har mark positive hai, to bada shared set hamesha zyada score deta hai.
- Teams ki ginti 32 bits se aage ja sakti hai.

> **Note:** Jo jodi theek best score wala set share karti hai, wo us set par ek hi baar gini jaati hai.

## Hal tak pahuncho

### Example 1: do kam stamps ek bade ko harate hain

Marks 6, 4, 4 aur cards 1, 1, 6, 6 lo. Card 1 aur 1 ka shared score 6 hai. Card 6 aur 6 ka 4 + 4 = 8 hai. Jawab 8, 1 team.

**Kyun ye example?** Sabse keemti stamp pehle lene wala greedy yahan 6 deta hai.

### Brute force

Saari jodiyon ka score nikaalne me 10^5 visitors par lagbhag 5·10^9 jodiyan hain.

### Optimal

Jodiyon ki jagah sets ke baare me poocho. Exhibits ka set kisi team ka shared hissa tabhi ho sakta hai jab do cards me wo ho. Har set ke liye use contain karne wale cards gino, ek-ek bit jodte hue. Do ya zyada cards wale sets me sabse bade marks wala lo. Marks positive hain, to aise best set wale do cards theek wahi set share karte hain, warna unka score aur bada hota. To har best set ke liye c(c−1)/2 jodo, aur koi jodi do baar nahi gini jaati.

## Code likho

Input padho, `bestTeams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stamp-cards-best-quiz-team-run]]

Time complexity O(n + k · 2^k) hai aur extra space O(2^k) hai.

Aam galti: marks ke hisaab se greedy stamps lena, ya sirf same cards ginna.

**Har set ke upar wale cards gino, phir jawab sets se padho.**
