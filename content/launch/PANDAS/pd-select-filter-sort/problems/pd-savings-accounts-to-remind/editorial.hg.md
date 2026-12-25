## Samasya

**Closed scheme ke bahar kaunse accounts mein paisa kam aur idle hai, ya khaali hain?**

```text
Input               Output
1                   101 103
3 child 500 90
101 basic 200 120
102 kisan 900 400
103 senior 0 5
```

Sample 1 mein account 101 mein 200 rupaye hain, 500 se kam, aur 120 din idle hai, 90 se zyada. Account 103 mein kuch nahi. Account 102 mein kaafi paisa hai.

## Samasya samjho

- Scheme wala test har chitthi par lagta hai, khaali accounts par bhi.
- "Se kam" aur "se zyada" mein limit shaamil nahi hoti.
- Khaali account ko idle days ki zaroorat nahi.

> **Note:** ek rule "or" ke aage hai, isliye "or" ke around brackets chahiye.

## Hal tak pahuncho

### Example 1: gaon ke teen accounts

Closed scheme senior, minimum 50 aur idle limit 7 lo. Pehla account senior hai aur khaali. Doosra basic hai, 40 rupaye aur 7 din idle. Teesra basic hai, 40 rupaye aur 8 din idle. Pehla scheme se hat jaata hai. Doosra 7 din se zyada idle nahi hai. Sirf teesre ko chitthi jaati hai.

**Kyun ye example?** isme ek row scheme rule ke liye, ek limit ke kinare ke liye aur ek pass hone wali hai.

### Brute force

Accounts par loop chalao aur `if` lagao, pehle closed scheme chhod do. Ye sahi aur padhne mein aasaan hai, bas lamba hai.

### Optimal

`query` condition ko string ki tarah padhta hai. Column naam seedhe likhte hain, space wala naam backticks mein, aur `@` function ka variable laata hai. String ke andar `and`, `or` chalte hain. Dono chitthi wale case ek bracket mein rakho aur scheme test ko `and` se jodo.

## Code likho

Input padho, `accounts_to_remind` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bahar wale brackets chhod dena, jisse `or balance == 0` scheme test se bach nikalta hai, kyunki `and` pehle judta hai.

**Mila jula rule ho to brackets likho, chahe order yaad ho.**
