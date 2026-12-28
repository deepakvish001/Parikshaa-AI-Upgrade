## Samasya

**Battery ki wo umar chuno jo scooters ko do sabse kam mile-jule groups mein baante, barabari aur chhote groups ke rules ke saath.**

```text
Input                                Output
2                                    15.000000 0.250000
6 2 1                                -1.000000 0.500000
12.00 30.00 6.00 24.00 18.00 30.00
0 1 0 1 1 0
4 2 2
5.00 5.00 5.00 9.00
0 0 1 1
```

Cut 15 ka left group do scooters ka aur shuddh hai, aur right group chaar ka hai jisme ek alag hai, isliye score 0.375 ka 4/6 hai.

## Samasya samjho

- Barabar ages hamesha saath rehti hain, isliye unke beech koi cut nahi hai.
- Har mix apne group ke size ke hisaab se gina jaata hai.
- Cut tab bhi return ho sakta hai jab wo mix ko kam na kare.

> **Note:** Tree ye khoj har node par har column ke liye karta hai. Isiliye uski speed ke liye sorting aur running ginti itni zaroori hain.

## Hal tak pahuncho

### Example 1: paanch scooters

Ages 1, 2, 3, 4, 5 aur faults 0, 0, 1, 1, 0. Fault 0 ki left ginti 1, 2, 2, 2 hai aur fault 1 ki 0, 0, 1, 2. Cut 2.5 par left group shuddh hai aur right mein ginti 1 aur 2 hai, mix 4/9; score uska 3/5 hai, 0.267. Baaki cuts ke score 0.4, 0.467 aur 0.4 hain. Jawab 2.5 hai.

**Kyun ye example?** Aakhri scooter right group ko bigaadta hai, isliye koi cut perfect nahi aur scores ko compare karna padta hai.

### Brute force

Har cut ke liye dono groups dobara gino. 50,000 alag ages par ye scooters ko 2.5 billion baar dekhna hai.

### Optimal

Age se sort karo. Ones ka table, har fault ka ek column, rows par ek running sum se saari jagahon ki left ginti ban jaata hai. Kul mein se left ghatao to right ginti milti hai. Mix aur score saari jagahon ke liye ek saath nikalte hain. Jahan age nahi badalti ya group bahut chhota hai wahan infinity rakho, sabse chhota score dhoondho, aur usse 1e-9 ke andar wali pehli jagah lo.

## Code likho

Input padho, `best_cut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + n k) hai aur extra space O(n k) hai.

Aam galti: Size se tolna bhool jaana. Tab ant mein khada ek alag scooter ek ke shuddh group ke saath jeet jaata hai, aur bada group pehle jitna hi mila-jula rehta hai.

**Ek baar sort karo, ginti chalne do, aur sirf un jagahon ko parkho jahan sawaal sach mein kaat sakta hai.**
