## Samasya

**Anjaan zero point aur scale wale boxes par pahiye jaancho, jabki labels sirf ek box ke hain.**

```text
Input           Output
1               1 1 0 1 0 0 0 1 0 1 0 0 1 1 0 0 0 1 1 1
3 0 40 20 2 1
0 82 115 1
0 80 110 1
0 75 89 0
0 82 84 0
0 91 112 1
0 84 90 0
0 75 106 1
0 86 108 1
0 76 96 0
0 95 107 1
0 73 95 0
0 91 85 0
0 78 111 1
0 75 93 0
0 87 111 1
0 87 121 1
0 87 93 0
0 89 91 0
0 87 113 1
0 72 93 0
0 92 85 0
0 74 93 0
0 81 87 0
0 88 115 1
0 88 113 1
0 82 93 0
0 77 96 0
0 78 109 1
0 80 110 1
0 83 91 0
0 89 117 1
0 91 112 1
0 79 119 1
0 84 107 1
0 87 89 0
0 81 90 0
0 80 95 0
0 78 105 1
0 75 91 0
0 89 108 1
1 297 411
1 269 357
1 268 -795
1 262 300
1 271 -688
1 259 -642
1 271 -795
1 262 297
1 265 -859
1 289 -35
1 254 -828
1 270 -731
1 264 175
1 274 103
1 266 -576
1 289 -641
1 264 -532
1 272 532
1 278 -80
1 264 114
```

Niyam box 0 se aata hai, par doosre box ke pahiye pehle apne hi box ki units mein likhe jaate hain; phir wahi niyam baith jaata hai.

## Samasya samjho

- Har box aur column ka saath mein apna zero point aur scale hai.
- Har box wahi mel dekhta hai, aadhe flat aur aadhe sahi.
- Jangli value pahiye ki ek reading bigaadti hai, poora pahiya nahi.

> **Note:** Saanjha mel hi is tareeke ko sahi banata hai. Agar ek box zyadatar flat pahiye dekhta, to uska beech kahin aur hota, aur beech milana nuksaan karta.

## Hal tak pahuncho

### Example 1: do boxes, ek column

Box 0 ki readings 10 12 14 16 18: beech 14, quartiles 12 aur 16. Box 1 ki 200 240 280 320 9000: beech 280, quartiles 240 aur 320. Box 0 par 16 matlab (16 - 14) / 4 = 0.5, aur box 1 par 320 matlab (320 - 280) / 80 = 0.5 bhi. Mean 2008 lete to box 1 ki saari achhi readings ek jaisi dikhtin.

**Kyun ye example?** Isme dono baatein ek saath dikhti hain, box ki units aur ek jangli value.

### Brute force

Sorted lists se saare boxes ko common units mein laao aur chhote steps se logistic niyam train karo. Chalta hai, par data par saikdon chakkar lagte hain.

### Optimal

Har box aur column ke liye median aur quartiles ke beech ki doori lo, box 0 ke liye bhi. Har reading ko in units mein median se doori banao, aur 2.5 se aage ho to 0 rakho, yaani beech. Phir dono classes ke average aur columns ke saanjhe phailaav se linear niyam nikaalo, jo columns ka aapas ka rishta istemaal karta hai. Wahi niyam har box ko jaanchta hai.

## Code likho

Input padho, `flat_wheels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) d log(n + q) + n d^2) hai aur extra space O((n + q) d) hai.

Aam galti: Saare naye pahiyon ko ek hi block mein laana. Boxes ek doosre se utne hi alag hain jitne box 0 se.

**Model ke safar se pehle har jagah ko uska apna ruler do.**
