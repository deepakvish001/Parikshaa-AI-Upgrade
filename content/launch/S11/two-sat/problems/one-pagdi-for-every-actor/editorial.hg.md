## Samasya

**Har actor ko do me se ek pagdi do, koi pagdi do baar na ho aur clash wali jodi stage par na aaye.**

```text
Input   Output
3 4 2   2 1 3
1 2
1 3
3 4
2 4
1 4
```

Actor 1 ko pagdi 1 dene se clash hota hai, to wo 2 leta hai aur baaki uske hisaab se chalte hain.

## Samasya samjho

- Har actor ka ek variable: pehli pagdi ya doosri.
- Ek pagdi ko hazaaron actors chah sakte hain.
- Clash pagdiyon ke baare me hai, kisi khaas actor ke nahi.

> **Note:** Clashes ke bina ye matching ka sawaal hai. Clashes ki wajah se 2-SAT chahiye.

## Hal tak pahuncho

### Example 1: ek bheed wali pagdi

Actors pehen sakte hain (5 ya 1), (5 ya 2), (5 ya 3). Pagdi 5 ke liye helpers h1, h2, h3 banao. Actor 1 le to h1 true. h1 se h2 true hota hai aur actor 2 rukta hai. h2 se h3 true hota hai aur actor 3 rukta hai. To teeno me zyada se zyada ek pagdi 5 leta hai, teen jodon ki jagah lagbhag chhe arrows se.

**Kyun ye example?** Teen chahne walon me bachat chhoti hai, 30000 me yahi poora solution hai.

### Brute force

Saari 2^n lists try karo. Ye bas gine-chune actors ke liye chalta hai.

### Optimal

Har pagdi ke chahne walon par ek chain rakho. Wisher j ko ek helper milta hai jiska matlab "pehle j me se kisi ke paas hai": choice se helper imply hota hai, pichhle helper se ye helper, aur pichhla helper ye choice rokta hai. Har arrow ke saath uska contrapositive. Aakhri helper ka matlab pagdi stage par hai, to clash c d ek hi rule hai: c ka aakhri helper imply kare d ka aakhri helper false. Graph me lagbhag 6n nodes aur kuch-kuch arrows hain; SCC nikalo aur actor variables padho.

## Code likho

Input padho, `pickPagdis` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-pagdi-for-every-actor-run]]

Time complexity O(n + k + r) hai aur extra space O(n + k + r) hai.

Aam galti: wishers ke har jode ke liye clause likhna. Ek popular pagdi me ye 45 crore clauses hain.

**Lambi list par "at most one" helpers ki chain hai, saare jode nahi.**
