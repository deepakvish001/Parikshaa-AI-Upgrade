## Samasya

**Winning score se neeche sabse bada score nikaalo aur uske students gino.**

```text
Input               Output
6                   75 2
75 90 60 90 75 40
```

Scores 75, 90, 60, 90, 75 aur 40 hain. Winning score 90 hai. 90 hata do to 75, 60, 75 aur 40 bachte hain, to runner-up score 75 hai aur do baar aata hai.

## Samasya samjho

- Scores repeat ho sakte hain.
- Runner-up winner se strictly kam hona chahiye.
- -1 aur 0 ka matlab hai ki aisa koi score nahi.

> **Note:** Doosra winner runner-up nahi hota.

## Hal tak pahuncho

### Example 1: winner der se aata hai

Scores 4, 6, 6, 9 lo. 4 ke baad sabse bada 4 hai aur koi second nahi. 6 aane par purana 4 second banta hai. Agla 6 sirf sabse bade ki ginti badhata hai. 9 par 6 apni ginti 2 ke saath second banta hai. Jawab 6 aur 2.

**Kyun ye example?** Score ke saath uski ginti bhi neeche jaani chahiye.

### Brute force

Alag alag scores lo, sort karo, aakhir se doosra chuno aur gino. Sahi aur chhota hai, lekin ek value ke liye sab sort karta hai.

### Optimal

`top` aur uski ginti, `second` aur uski ginti rakho. `top` se bada score purani jodi neeche bhejta hai. `top` ke barabar score top ki ginti badhata hai. Dono ke beech wala naya second banta hai, aur `second` ke barabar wala uski ginti badhata hai.

## Code likho

Input padho, `runnerUp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:runner-up-score-in-quiz-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: repeat hue winning score ko runner-up ban jaane dena, ya purane winner ko neeche na bhejna.

**Jab best badalta hai, to purana best next best ban jaata hai.**
