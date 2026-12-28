## Samasya

**Har ink ki boondein nikalo jinse har sensor apna target padhe, aur raaste mein digits na khoyen.**

```text
Input   Output
1       2.000000 3.000000
2
0 2
4 1
6 11
```

Sensor 0 ko ink 0 dikhti hi nahi, isliye uski row ink 0 ko hata nahi sakti. Rows badalne par pehli row kehti hai 4x + y = 11, aur doosri 2y = 6. Isliye y 3 hai aur x 2.

## Samasya samjho

- `A` ki har row apne `b` ke saath ek equation hai, aur equations ka kram maayne nahi rakhta.
- Jawab mein inks ka kram wahi rehta hai, kyunki sirf rows jagah badalti hain.
- `1e-20` jaisa number zero nahi hai, phir bhi divide karne ke liye bahut kharab hai.

> **Note:** Float lagbhag 16 digits rakhta hai. 1e20 size ke number mein 1 jodo to wo 1 gayab ho jaata hai.

## Hal tak pahuncho

### Example 1: do inks, ek bahut chhota number

Rows lo 1e-20, 1 target 1 ke saath aur 1, 1 target 3 ke saath. Bina swap doosri row -1e20 aur target -1e20 ban jaati hai, isliye y 1 aur phir x 0 aata hai. Swap ke saath y 1 aur x 2 hai, jo sahi hai.

**Kyun ye example?** Wahi hisaab do baar hota hai, farq sirf rows ke kram ka hai.

### Brute force

Exact fractions kabhi digit nahi khote, par har step par lambe hote jaate hain. 150 inks par wo bahut dheeme hain.

### Optimal

Har column mein diagonal se neeche sabse bada size dhoondho. Us row ko target ke saath upar lao, aur uska sahi guna neeche ki sab rows se ek array step mein ghatao. Phir triangle ko aakhri row se upar solve karo.

## Code likho

Input padho, `ink_amounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Rows tabhi badalna jab divisor theek zero ho. Program chalta hai, koi warning nahi deta, aur jawab galat hota hai.

**Sabse bada divisor chuno, sirf chal jaane wala nahi.**
