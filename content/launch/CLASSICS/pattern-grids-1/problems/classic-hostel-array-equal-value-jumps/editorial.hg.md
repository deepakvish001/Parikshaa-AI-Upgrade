## Samasya

**Locker 0 se aakhri locker tak steps aur same-tag jumps se kam se kam moves batao.**

```text
Input         Output
6             3
4 9 6 2 9 3
```

Locker 0 sirf locker 1 par step le sakta hai. Phir tag 9 se locker 4 par jump, aur ek step me locker 5.

## Samasya samjho

- Step padosi par jaata hai, jump kisi bhi same tag wale locker par.
- Har move ki keemat 1 hai.
- Aakhri locker tak steps se hamesha pahunch sakte hain.

> **Note:** Ek tag lagbhag har locker par ho sakta hai, to possible jumps bahut zyada ho sakte hain.

## Hal tak pahuncho

### Example 1: peeche jaana faaydemand hai

Tags `1 2 3 4 5 2 9 8 7` lo. Seedha chalne me 8 moves lagte hain. Locker 1 par jaao, locker 5 par jump karo aur end tak step lo: 1 + 1 + 3 = 5.

**Kyun ye example?** Sabse achha raasta seedhi line chhod sakta hai, isliye pakke greedy niyam fail hote hain.

### Brute force

Har locker ko bada count do aur har move se baar baar sudhaaro. Ye lockers ke saare jode try karta hai, to 100000 lockers par ek round hi 10 billion checks hai.

### Optimal

Saare moves ki keemat 1 hai, isliye locker 0 se breadth-first search kam se kam moves deti hai. Pehle lockers ko tag ke hisaab se group karo. Jab koi locker expand ho, uske dono padosi aur uske tag ka group jodo, phir group delete kar do. Group ke sab lockers ko tabhi sabse chhota count mil gaya, to dobara dekhne se kuch nahi milega. Har locker aur har list entry ek hi baar chalti hai. Interviewer aage raasta maang sakta hai: yaad rakho har locker kahan se mila.

## Code likho

Input padho, `fewestHops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-array-equal-val-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: lists ko rakhe rehna. Saare tags barabar hon to har locker baaki sabko chalta hai aur run quadratic ho jaata hai.

**Groups par BFS me har group sirf ek baar kholo aur phir hata do.**
