## Samasya

**Kai photos ke nishaanon se har khambe ki jagah dhoondho, aur batao ki wo asli ho sakti hai ya nahi aur kitna achha fit hai.**

```text
Input                  Output
1                      1 1.000000 0.500000 4.000000 0.000000
2 3                    2 1.000000 0.000000 -4.000000 0.000000
100 0 0 0              0 0.000000 0.000000 0.000000 0.000000
0 100 0 0
0 0 1 0
-200 0 0 400
0 -200 0 0
0 0 -2 0
1 25 12.5 1 -25 12.5
1 -25 0 1 25 0
1 30 40 0 -1 -1
```

Pehla khamba (1, 0.5, 4) par hai aur error nahi, doosra dono cameras ke peeche hai, teesre ki sirf ek ray hai.

## Samasya samjho

- Camera matrix kisi bhi size aur sign mein aa sakti hai; tay roop mein c asli depth ban jaata hai.
- Sirf khamba dikhane wali photos gini jaati hain, jagah, depth ki jaanch aur error teeno mein.
- Jo sum kam kiya jaata hai wo pixel error nahi hai: har galti apni depth se multiply hoti hai.

> **Note:** Camera ke peeche ki jagah bhi ek pixel deti hai. Akela fit ye nahi dekh sakta, isliye depths baad mein dekhte hain.

## Hal tak pahuncho

### Example 1: 2 ki doori par do cameras, dono ka factor 100

Nishaan u = 50 aur u = 10 hain. Rows kehti hain 50 Z - 100 X = 0 aur 10 Z - 100 X = -200. Farq 40 Z = 200 hai, isliye Z = 5 aur X = 2.5. Jaanch: 100 · 2.5 / 5 = 50 aur 100 · 0.5 / 5 = 10.

**Kyun ye example?** Alag u wali do rows depth tay karti hain; u barabar hote to rays kabhi na milti.

### Brute force

Ek ek khambe ki apni chhoti least-squares problem sahi hai, par hazaaron khambon par lamba Python loop banta hai.

### Optimal

Pehle matrices ka size aur sign theek karo. Phir saare khambon aur photos ki rows ka ek block banao aur chhupi hui rows 0 karo. Photos par products jodne se har khambe ka ek 3 × 3 system milta hai, aur `np.linalg.solve` sabko ek saath leta hai. Do se kam photos wale khambon ko ek seedha system do aur unki row khaali karo.

## Code likho

Input padho, `locate_poles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: Matrices ko jaisi mili waisi lena. Tab 100 guna badi matrix sum mein 10,000 guna zyada ginti hai.

**Pehle har camera ko barabar awaaz do, phir rays ko vote karne do.**
