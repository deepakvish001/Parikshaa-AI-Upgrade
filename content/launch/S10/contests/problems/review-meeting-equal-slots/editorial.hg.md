## Samasya

**Har start aur limit ke liye sabse lambi meeting batao jisme count guna sabse bade minute limit ke andar rahe.**

```text
Input         Output
6 4           3 2 0 2
3 1 4 1 5 2
1 13
2 9
5 4
1 6
```

Position 1 se 1, 2, 3 aur 4 requests ki value 3, 6, 12 aur 16 hai, to 13 minute me jawab 3 hai.

## Samasya samjho

- Meeting queue ka lagataar hissa hai jo `s` se shuru hota hai.
- Uski lambai count guna usme sabse bade minute hai.
- Pehla request hi bahut slow ho to jawab 0 hai.

> **Note:** Request jodne se meeting kabhi chhoti nahi hoti.

## Hal tak pahuncho

### Example 1: beech me ek slow request

Minutes `2 2 8 1` lo, start 1, x = 20. Ek request 2 minute, do 4, teen 3 × 8 = 24. To jawab 2 hai, chahe chautha request tez ho.

**Kyun ye example?** Slow ke baad wala tez request madad nahi kar sakta, isliye search safe hai.

### Brute force

Har sawaal ke liye s se aage chalo. Ye O(n · q) hai, ek billion se zyada steps.

### Optimal

Length badhne par count aur maximum dono sirf badhte hain, to unka product monotonic hai aur length par binary search chalta hai. Sparse table length 1, 2, 4 aadi ke har block ka maximum rakhti hai. Koi bhi range aise do blocks se dhak jaati hai, to har check O(1) hai. Product ko 64 bits me milao.

## Code likho

Input padho, `meetingLengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:review-meeting-equal-slots-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: Sparse table ka sirf pehla block padhna, jisse range ka aakhri hissa chhoot jaata hai.

**Monotonic condition aur tez range maximum se har jawab logarithmic time me milta hai.**
