## Samasya

**Tower ko simulate karo aur bache hue cups print karo.**

```text
Input         Output
6             1
4 3 3 2 2 3   4
```

Pehle 2 ka jodaa hatta hai, jisse aakhri 3 neeche ke do 3 se jud paata hai.

## Samasya samjho

- Number `v` wala cup tabhi hatta hai jab `v` cups number `v` ke upar saath hon.
- Check har cup ke baad hota hai.
- Removal se khule cups ginte rehte hain.

> **Note:** Number 1 wala cup rakhte hi hat jaata hai.

## Hal tak pahuncho

### Example 1: ek group ke andar doosra

3, 3, 2, 2, 3 rakho. Runs (3,2), phir (2,2) jo saaf ho jaata hai, phir aakhri 3 se (3,3), jo bhi saaf.

**Kyun ye example?** Andar wala group hatne ke baad hi bahar wala poora hota hai.

### Brute force

Har cup ke baad upar se ek jaise cups gino. Bade numbers ka ooncha block ise quadratic bana deta hai.

### Optimal

Sirf upar ka hissa badalta hai, to stack lo. Ek jaise cups ke har block ko number aur count ka ek pair rakho. Naya cup ya to upar ka count badhata hai ya naya pair shuru karta hai. Count number ke barabar ho to pair pop karo. Neeche wala pair apne purane count ke saath upar aa jaata hai. Wo pehle se poora ho hi nahi sakta, to har cup par ek check kaafi hai.

## Code likho

Input padho, `cupsLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-stall-cup-tower-clearing-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: tower me kahin bhi pade number ko ginna, sirf upar wale block ko nahi.

**Jab sirf run ki length maayne rakhti ho, to single items nahi, runs rakho.**
