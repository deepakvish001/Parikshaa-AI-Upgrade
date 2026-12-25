## Samasya

**Goal tak pahunchne ke liye sabse kam kitne cards up ya down lagenge, aur aise kitne chunav hain.**

```text
Input   Output
4 3     2 4
2 3 1
2 1 3
1 3 2
2 1 3
1 3 2
```

Sirf card 2 aur 3 ka joda kaam karta hai, aur har ek up ya down ho sakta hai, to 2 cards, 4 tareeke.

## Samasya samjho

- `goal[i]` wo hole hai jahan thread `i` ko pahunchna hai.
- Card poore holes ko ghumata hai, aur gaddi me uska kram tay hai.
- Jawab do numbers hain, ya `-1`.

> **Note:** Cards ka kram nahi badal sakta, kyunki pehle ek shuffle phir doosra, ulte kram jaisa nahi hota.

## Hal tak pahuncho

### Example 1: ant se ulta chalna

3 threads par do cards lo. Card 1 ko start se aage chalao. Goal se card 2 ko ulta karo. Dono se ek hi arrangement bane to wo chunav ka joda sahi hai.

**Kyun ye example?** Isse dikhta hai ki doosra aadha aakhri card se beech ki taraf kyun chalta hai.

### Brute force

22 cards me se har ek ke 3 chunav try karo. Ye lagbhag 31 billion paths hain, bahut slow.

### Optimal

Gaddi ko aadha karo. Start se pehle 11 cards par up, down ya aside lagao, aur har arrangement ke liye sabse kam cards aur tareekon ki ginti rakho. Goal se baaki cards ke saath yahi karo, aakhri card pehle; up aur down ek doosre ke ulte hain, to wahi do moves lagte hain. Har taraf zyada se zyada 177147 entries hain. Jo arrangement dono taraf ho, uske card counts jodo, way counts gunao, aur sabse chhota jod rakho.

## Code likho

Input padho, `fewestCards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loom-shuffle-cards-up-down-asi-run]]

Time complexity O(3^(n/2) · (t + n)) hai aur extra space O(3^(n/2)) hai.

Aam galti: doosra aadha seedhe kram me lagana, ya ek hi arrangement tak kai raaste hone par ek hi rakhna.

**Jab steps ulte ho sakein, to beech me milo aur counts ko gunao.**
