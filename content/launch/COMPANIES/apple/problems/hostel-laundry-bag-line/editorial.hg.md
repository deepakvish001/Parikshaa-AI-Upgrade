## Samasya

**Saare events ke beech bags ki line sambhaalo aur aakhir me print karo.**

```text
Input   Output
5 5     3
1 7 3   9 1
1 9 2   7 7
1 7 4   4 6
2 9 1
1 4 6
```

Student 7 ke 7 kapde ho jaate hain, jo 5 ki limit se upar hai, to bag 7, bag 9 ke peeche jaata hai. Baad me bag 9 se 1 kapda nikalta hai par wo aage hi rehta hai. Bag 4 naya hai aur sabse peeche judta hai.

## Samasya samjho

- Bag ka naam uska student hai, aur har student ka zyada se zyada ek bag hai.
- Sirf give bag ko hila sakta hai. Return ginti badalta hai aur bag ko hata sakta hai.
- Jawab bags ka kram hai, sirf unki ginti nahi.

> **Note:** Jo bag hat gaya uski purani jagah khatam ho gayi. Student dobara kapde de to naya bag peeche se shuru hota hai.

## Hal tak pahuncho

### Example 1: bhara bag, khaali bag

Limit 3 lo. Student 2 do kapde de, phir student 5 ek kapda: line 2, 5 hai. Student 2 do aur de: ab 4 hain, limit se upar, to line 5, 2 ho gayi. Student 5 ka ek kapda lautao: bag khaali hokar hat jaata hai. Line me sirf 2 hai, 4 kapdon ke saath.

**Kyun ye example?** Ek chhote run me kram ke dono badlaav dikh jaate hain.

### Brute force

Sidhi list rakho aur har event par usme dhoondho. 42000 bags aur 60000 aur events par ye lagbhag dhaai billion steps hain.

### Optimal

Hash map student se seedha uske bag tak le jaata hai. Bags ek linked kram me bhi rehte hain, to bag ko kaat kar peeche jod sakte ho bina baakiyon ko khiskaaye. Java me `LinkedHashMap` remove aur put se ye karta hai. Python me `dict` insertion order rakhta hai, to key delete karke dobara daalo. Har event constant time leta hai.

## Code likho

Input padho, `laundryLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-laundry-bag-line-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khaali bag ko count 0 ke saath map me rakhna. Wo student lautta hai to bag purani jagah par dikhta hai.

**Dhoondhne ke liye map aur hilaane ke liye linked kram, dono saath kaam karte hain.**
