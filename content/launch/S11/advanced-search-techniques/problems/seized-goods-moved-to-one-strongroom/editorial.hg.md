## Samasya

**Posts ka sabse lamba run nikaalo jiske boxes budget me ek strong room tak pahunch sakein.**

```text
Input     Output
4 5       3 1
1 2 4 9
1 1 1 1
0 1 0 0
```

Strong room kilometre 2 par hai, to posts 1 se 3 ka kharch 3 hai. Chaaron ka 10 hota.

## Samasya samjho

- Kharch = boxes guna distance, poore run par juda hua.
- Strong room run se door bahar bhi ho sakta hai.
- Jawab me positions post numbers hain, 1 se.

> **Note:** Agar koi run kisi room se khaali ho sakta hai, to uske andar ka har chhota run bhi usi room se. Isliye sliding window chalta hai.

## Hal tak pahuncho

### Example 1: median allowed nahi

Posts 0, 10, 11 par, ek ek box, rooms sirf 0 aur 11 par. Median 10 par hai. Room 11 ka kharch `11 + 1 + 0 = 12` hai, room 0 ka `0 + 10 + 11 = 21`.

**Kyun ye example?** Best room median ke bagal me hai, median par nahi.

### Brute force

Har run ko har strong room ke saath try karo. Ye n ki chauthi power jaisa badhta hai.

### Optimal

Ek run ke liye kharch, jagah ke hisaab se, weighted median tak girta aur uske baad badhta hai. To best strong room median par ya usse pehle wala aakhri, ya median par ya baad wala pehla hai. `w` aur `w * x` ke prefix sums kisi bhi jagah ka kharch `O(1)` me dete hain, aur `w` ke prefix par binary search median deta hai. Window daayein badhao aur jab dono rooms mehenge hon tab baayein se posts hatao.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seized-goods-moved-to-one-stro-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf window ke andar wale strong rooms dekhna.

**Convexity bahut saari jagahon ko do me badal deti hai.**
