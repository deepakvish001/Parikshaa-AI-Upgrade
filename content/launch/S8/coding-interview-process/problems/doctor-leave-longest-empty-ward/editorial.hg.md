## Samasya

**Ek doctor ko aise hatao ki sabse lamba lagataar khaali samay bada se bada ho.**

```text
Input   Output
20 3    8 3
2 8
6 12
15 18
```

Minute 15 se 18 ke beech sirf doctor 3 hai, aur uske dono taraf free hai. Use hatane se 12 se 20 tak 8 ka ek gap ban jaata hai.

## Samasya samjho

- Shift `start` se `end` tak cover karti hai, to 4 par khatam aur 4 par shuru hone wali shifts ke beech gap nahi.
- Ek doctor ko chhutti leni hi hai.
- Purana gap bhi ginta hai, chahe koi bhi chhutti par ho.

> **Note:** Interviewer se saaf karo: chhutti zaroori hai kya, aur ek gap chahiye ya total? Phir hatao-aur-milao wala idea batao, aur use sudhaaro.

## Hal tak pahuncho

### Example 1: ek shift ke do akele hisse

20 ka din lo, shifts 0 se 14 aur 6 se 8, aur teesri 16 se 20. Pehle doctor ke bina 0 se 6 khaali, phir 6 se 8 cover, phir 8 se 16 khaali: 8 minute. 14 se 16 wala purana gap isi run ke andar hai.

**Kyun ye example?** Ek shift hatane se do alag gaps khul sakte hain, aur sirf lamba wala ginta hai.

### Brute force

Har doctor ke liye baaki saari shifts milao aur sabse bada gap dhoondho. 40000 doctors par ye 1.6 billion steps hai.

### Optimal

Saare starts aur ends sort karo. Do padosi times ke beech duty wale doctors nahi badalte. Doctor `i` ke bina tukda khaali rehta hai jab use koi cover nahi karta, ya sirf `i` karta hai. Tukdon par chalo aur current owner ka run rakho. Naye owner ka run usse theek pehle ke free minutes se shuru hota hai. Do ya zyada doctors wala tukda har run khatam karta hai. Duty wale numbers ka XOR akele doctor ka naam bata deta hai.

## Code likho

Input padho, `worstLeave` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:doctor-leave-longest-empty-war-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf pichhli aur agli shift se compare karna. Koi lambi purani shift ab bhi ward cover kar sakti hai.

**Har removal ko ek saath parkhne ke liye poochho ki kin tukdon ka sirf ek owner hai.**
