## Samasya

**Wo units dhoondho jinka output saari rows par 0 hai, har ek jaagne se kitna door hai, aur kitne weights tak koi row nahi pahunchti.**

```text
Input      Output
1          2 5
2 2 3      1 2
1 0        1.500000 0.000000
2 0
1 -1 -2
5 5 5
0 -0.5 2
1 1 1
1 1 -1
```

Unit 1 aur 2 kabhi 0 se upar nahi jaate, unke sabse achhe scores -1.5 aur 0 hain; unke 4 weights aur zero input wala ek weight milkar 5 hote hain.

## Samasya samjho

- Score theek 0 ho tab bhi unit so raha hai.
- Jaage hue unit ke bhi untouched weights ho sakte hain, jab input ya incoming gradient 0 ho.
- Untouched har row ke hisse ki baat hai, sum ki nahi.

> **Note:** Aksar bahut bada step iska kaaran hota hai: bias 0 se bahut neeche gir jaata hai, aur phir koi gradient use upar nahi utha sakta.

## Hal tak pahuncho

### Example 1: teen rows par ek unit

Scores -4, -0.75 aur -2 hain. Sab 0 ya usse kam hain, isliye unit so raha hai. Bias 0.75 badhao to -3.25, 0 aur -1.25 milte hain: ab bhi so raha hai. 0.75 se zyada badhane par doosri row jaag jaati hai. Gap 0.75 hai.

**Kyun ye example?** Isse dikhta hai ki 0 ke sabse paas wali row faisla karti hai, pehli row ya mean nahi.

### Brute force

Har score loops se nikalo aur phir har weight ke liye saari rows dekho. 600 rows, 200 inputs aur 250 units par ye 30 million products hain, plain Python mein bahut dheema.

### Optimal

Har column ka sabse bada score lo. 0 ya kam ho to unit so raha hai, aur is value ka minus hi gap hai. Weights ke liye ek table banao jo 0 na hone wale inputs dikhaye, aur ek jo gradient wale jaage cells dikhaye. Unka matrix product har weight tak pahunchne wali rows ginta hai; uske zeros gino.

## Code likho

Input padho, `sleep_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d * m) hai aur extra space O(n * m + d * m) hai.

Aam galti: Taiyaar gradient mein zeros ginna. 1 aur -1 jaise do hisse kat jaate hain, jabki dono rows weight tak pahunchi thin.

**Sabse achhi row tay karti hai ki unit zinda hai ya nahi, aur bina zinda row wala unit kuch nahi seekhta.**
