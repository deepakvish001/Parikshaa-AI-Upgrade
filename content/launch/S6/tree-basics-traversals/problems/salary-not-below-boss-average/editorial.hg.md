## Samasya

**Un employees ko gino jo apne upar ke saare bosses ke average se kam nahi kamaate.**

```text
Input               Output
6                   5
50 60 40 55 70 50
```

Head gina jaata hai, phir 60 aur 70. 40, 50 se kam hai. 55 average 55 ke barabar hai, aur 40 ke neeche wala 50 average 45 se upar. Kul 5.

## Samasya samjho

- Har number ek salary hai, aur `-1` yaani wahan koi nahi.
- Bosses sirf head se neeche wale raaste ke log hain.
- Average round nahi hota.

> **Note:** Bosses ka average seedhe boss ki salary se kam ho sakta hai.

## Hal tak pahuncho

### Example 1: average me aadha

`3 6 -1 4` lo. Head 3 gina jaata hai. 6, 3 se upar hai, to gina jaata hai. 4 ke bosses 3 aur 6 hain, average 4.5, aur 4 usse kam hai, to nahi gina jaata. Jawab 2.

**Kyun ye example?** Yahan average poora number nahi hai, to use neeche round karne se galat jawab aata hai.

### Brute force

Har employee se head tak upar chalo, salary jodo aur log gino. 100000 ki chain me ye karib 5 billion steps hai, bahut slow.

### Optimal

Child ka raasta parent ka raasta plus parent hai. To do numbers neeche le jao, upar ki salary ka jod aur wo kitne log hain. Salary guna log ko jod se milao, divide ki zaroorat nahi. Phir naya jod aur ginti dono children ko do. Apna stack lambi chain ko safe rakhta hai.

## Code likho

Input padho, `countFair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:salary-not-below-boss-average-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poore numbers me divide karna, jisse average neeche round ho jaata hai.

**Divide nahi, multiply karke milao.**
