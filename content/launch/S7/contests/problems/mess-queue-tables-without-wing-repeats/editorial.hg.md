## Samasya

**Line ko kam se kam 2 lambe tukdon me kaatne ke tareeke gino jinme saari wings alag hon.**

```text
Input       Output
5           2
1 2 3 4 1
```

1 2 3 4 1 me dono 1 alag tables par hone chahiye. Pehli table do ya teen students le sakti hai.

## Samasya samjho

- Plan is baat se tay hota hai ki tables kahan shuru hoti hain.
- Table me ek wing do baar nahi ho sakti, aur 2 students chahiye.
- Ginti modulo 1000000007 li jaati hai, aur 0 bhi asli jawab hai.

> **Note:** Saari wings alag hon to plans ki ginti Fibonacci numbers ki tarah badhti hai.

## Hal tak pahuncho

### Example 1: beech me ek repeat

7 8 9 7 lo. 0 students ke liye plans 1 hai. 1 student ke liye 0. 2 students par table (7 8) se 1. 3 students par sirf (7 8 9) chalta hai, to 1. 4 students par wing 7 dobara aati hai, to aakhri table jagah 2 ya uske baad se shuru hoti hai: (9 7) plans 1 ke baad, ya (8 9 7) plans 0 ke baad. Total 1.

**Kyun ye example?** Doosra 7 left end ko aage dhakelta hai, aur shuru se start hona band ho jaata hai.

### Brute force

Pehli table ki har length try karke recursion karo. Plans exponential badhte hain, to ye 100000 tak nahi pahunchta.

### Optimal

`plans[i]` pehle `i` students ke plans gine. Aakhri table jagah `j+1..i` hai jahan `j <= i-2`, aur uski wings tab alag hain jab `j >= left`. Yahan `left` `i` tak kisi bhi repeat hui wing ki sabse badi pichhli jagah hai, aur ye sirf badhta hai. To `plans[i]` `plans[left..i-2]` ka jod hai, jo prefix sums ek step me dete hain.

## Code likho

Input padho, `seatingPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-queue-tables-without-wing-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `left` ko sirf nayi wing se set karna, ya ghatane ke baad modulus jodna bhool jaana.

**Jab allowed starts ek range banayein, to table ke prefix sums rakho.**
