## Samasya

**a se b ke raaste par t minute baad robot wala joint batao.**

```text
Input           Output
7               3
1 2 3 4 5 6 7
4 6 3
```

Sample 1 me robot 4 se 2, phir 1, phir neeche 3 aur 6 par jaata hai. Teesre minute ke baad wo joint 3 par hai.

## Samasya samjho

- Raasta `a` se mod wale joint tak upar aur phir `b` tak neeche jaata hai.
- Har minute ek pipe hai, to position 0 `a` hai.
- Bada `t` ho to robot `b` par rehta hai.

> **Note:** Mod wala joint khud `a` ya `b` ho sakta hai. Tab raasta sirf neeche ya sirf upar hota hai.

## Hal tak pahuncho

### Example 1: top se neeche mod

`1 2 3 4 5 6 7`, a = 4, b = 5, t = 2 lo. 4 se upar: 4, 2, 1. 5 se upar: 5, 2, 1. Saajha 1 aur phir 2 kaato, aur 2 ko mod yaad rakho. Raasta 4, 2, 5 hai. 2 minute baad robot 5 par.

**Kyun ye example?** Mod sabse upar wala joint nahi hai. Poora upar tak jaana galat hota.

### Brute force

Har joint ke liye dekho ki wo raaste par hai aur `a` se kitna door hai, har baar lists banakar. Joints ki lambi line me karib 10^8 steps.

### Optimal

Har joint ka parent rakho. `a` se top tak aur `b` se top tak joints likho. Jab tak dono lists same joint par khatam hon, dono se hatao; aakhri hataya hua joint mod hai. Pehli list ka bacha hissa, mod, aur doosri list ulti jodo. Index `t` padho, ya `t` bada ho to aakhri index.

## Code likho

Input padho, `jointAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pipe-crawler-joint-after-t-min-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: mod wala joint kho dena, jisse uske baad ki har position ek se khisak jaati hai.

**Tree ka raasta do upar wali lists hai jo pehle saajhe node par judti hain.**
