## Samasya

**Un employees ko gino jo apne upar ke har boss jitna ya usse zyada kamaate hain.**

```text
Input               Output
6                   4
50 60 40 55 70 50
```

Head 50 gina jaata hai. 60 bhi, aur uske neeche 70 bhi, par 55 nahi. 40 nahi, aur 40 ke neeche 50 gina jaata hai kyunki wo head ke barabar hai.

## Samasya samjho

- Har number ek salary hai, aur `-1` yaani wahan koi nahi.
- Upar ke bosses sirf head se raaste wale log hain.
- Doosri branches ke log maayne nahi rakhte.

> **Note:** Seedhe boss se zyada hona kaafi nahi. Upar ka koi boss zyada kamaa sakta hai.

## Hal tak pahuncho

### Example 1: ek girawat aur ek chadhai

`8 5 9 7` lo. Head 8 gina jaata hai. 5, 8 se kam hai. 9, 8 se zyada hai to gina jaata hai. 7, 5 ke neeche hai, 5 se zyada par 8 se kam, to nahi. Jawab 2.

**Kyun ye example?** Aakhri employee seedhe boss se jeetta hai aur head se haarta hai, wahi case jisme kam gehra check galti karta hai.

### Brute force

Har employee se upar chalo jab tak zyada kamaane wala boss na mile. Badhti salary wali 100000 logon ki chain me ye karib 5 billion steps hai, bahut slow.

### Optimal

Bosses ke baare me bas unki sabse badi salary chahiye. To head se ek baar neeche chalo aur wo number saath le jao. Salary usse kam nahi to node gino. Phir dono me se badi value dono children ko do. Apna stack lagao, kyunki chain kuch languages me recursion ke liye bahut gehri hai.

## Code likho

Input padho, `countStandouts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:salary-above-every-boss-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf seedhe boss se milana, ya `>` likh kar barabar salaries kho dena.

**Raaste ki wahi ek baat neeche le jao jo chahiye.**
