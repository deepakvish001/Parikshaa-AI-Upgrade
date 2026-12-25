## Samasya

**Wo pairs (rows, har row ke students) gino jinka guna n ho aur dono limits maane.**

```text
Input     Output
30 5 15   3
```

30 students, zyada se zyada 5 rows aur ek row me 15: sirf 2, 3 aur 5 rows chalti hain. Ek row me 30 students chahiye honge, aur 6 rows limit se zyada hain.

## Samasya samjho

- Har student kahin khada hai, to rows guna har row ke students barabar `n` hai.
- Shape ke dono number ka order hai: pehla number rows ka hai.
- Jawab `0` ho sakta hai, jaise jab dono limits bahut chhoti ho.

> **Note:** Number 10^12 tak jaate hain, isliye 32-bit integer kaafi nahi.

## Hal tak pahuncho

### Example 1: students ki ek square ginti

36 students lo aur limit koi rukawat nahi. Divisor ke jode hain (1, 36), (2, 18), (3, 12), (4, 9) aur (6, 6). Pehle chaar jode do-do shapes dete hain, har order ka ek. Jodi (6, 6) sirf ek shape deti hai. To kul 9 shapes hain.

**Kyun ye example?** Isme ek square jodi hai, aur yahi wo jagah hai jahan dono order ginna galat ho jaata hai.

### Brute force

1 se n tak har rows ki ginti try karke check karo. n 10^12 ke paas ho to karib 10^12 check, bahut slow.

### Optimal

Divisors jodon me aate hain. Agar `d * e = n` aur `d <= e`, to `d * d <= n`. Matlab har jodi ka chhota number `n` ke square root tak hi hota hai. Jab tak `d * d <= n`, har `d` try karo. Agar `d`, `n` ko divide kare to `e = n / d` lo. `e` students wali `d` rows check karo, aur `d`, `e` alag ho to `d` students wali `e` rows bhi. Ye zyada se zyada das lakh steps hain.

## Code likho

Input padho, `countShapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-school-ground-student-re-run]]

Time complexity O(sqrt n) hai aur extra space O(1) hai.

Aam galti: square number ki beech wali jodi ke dono order gin lena, jisse ek shape do baar gin jaata hai.

**Square root tak chalo aur har divisor ka saathi saath me lo.**
