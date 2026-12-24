## Samasya

**Notifications ka sabse lamba tukda batao jisme zyada se zyada `k` repeats hon.**

```text
Input         Output
6 1           4
4 8 4 9 8 8
```

`k = 1` ke saath `4 8 4 9` me sirf doosra 4 repeat hai. Agla 8 jodne par doosra repeat ho jaata hai, to 5 lambai ka koi tukda nahi chalta.

## Samasya samjho

- Tukde ke andar kisi app ka pehla notification free hai.
- Usi app ka har agla notification ek repeat hai.
- Tukda lagaatar hona chahiye.

> **Note:** Repeat sirf chune hue tukde ke andar dekha jaata hai. Tukde se pehle aaya app nahi ginte.

## Hal tak pahuncho

### Example 1: ek app ki teen copies

`1 1 1 2 3` aur `k = 1` lo. Window `1 1` tak badhti hai, ek repeat ke saath. Teesra 1 do repeats banata hai, to left wala 1 nikalta hai aur window phir `1 1` hai. Phir `1 1 2` aur `1 1 2 3` me ek hi repeat rehta hai. Jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki ek hi app kai repeats de sakta hai, aur left sira limit paar hone par hi hilta hai.

### Brute force

Har start se right badho aur set se repeats gino. `k` bada ho to kuch jaldi nahi rukta, to 100000 starts karib 5 billion steps lete hain.

### Optimal

Repeats window badhne par hi badhte hain aur chhoti hone par hi ghatte hain. Isliye naye right sire ke liye left sire ko peeche nahi jaana padta. Window me har app ki ginti rakho. Pehle se maujood app ki nayi copy ek repeat jodti hai. Jab tak repeats `k` se upar hain, left wala item hatao; agar uski copies bachi hain to ek repeat kam hota hai. Window ki lambai note karo.

## Code likho

Input padho, `longestCalm` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:notification-run-with-few-repe-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: extra copies ke bajaye wo apps ginna jo do baar aaye hain. Ek app ki teen copies do repeats hain.

**Jab achhe tukde ka chhota hissa bhi achha ho, to sliding window lagao.**
