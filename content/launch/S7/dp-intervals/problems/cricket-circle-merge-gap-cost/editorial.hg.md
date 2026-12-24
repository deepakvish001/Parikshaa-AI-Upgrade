## Samasya

**Circle ke groups ko sabse kam total mehnat me ek banao.**

```text
Input   Output
3       2
4 1 3
```

Strengths 4, 1, 3 hain. 1 aur 3 jodne me 2 mehnat lagti hai aur 4 banta hai. Use doosre 4 se jodne me kuch nahi lagta. Total 2.

## Samasya samjho

- Pehla aur aakhri group bhi padosi hain.
- Mehnat dono strengths ka fark hai, jod nahi.
- Har step me groups ki ginti ek kam hoti hai.

> **Note:** Barabar strength wale muft me judte hain.

## Hal tak pahuncho

### Example 1: wrap kyun matter karta hai

Strengths 1, 5, 1 lo. Line me dono 1 seedha nahi jud sakte: 1 aur 5 jodne me 4, phir 6 aur 1 me 5, total 9. Circle me dono 1 padosi hain. Unhe 0 me jodkar 2 banao, phir 2 aur 5 ko 3 me jodo. Total 3 hai.

**Kyun ye example?** Isse dikhta hai ki circle me chunav zyada hain.

### Brute force

Har padosi joda baar baar aazmaao. Kram factorial ki tarah badhte hain, 150 groups ke liye bahut zyada.

### Optimal

Kisi bhi poore kram me circle ki kam se kam ek seema kabhi join se paar nahi hoti, to circle wahan khol kar line ban jaata hai. List ko do baar likhne par har aisi line lambai `n` ki window me milti hai. Window ke liye aakhri join use do hisson me baantta hai, aur kharch dono ke sum ka fark hai, jo prefix sum se turant milta hai. Chhoti window se lambi bharo, phir lambai `n` ki `n` windows me se best lo.

## Code likho

Input padho, `leastEffort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cricket-circle-merge-gap-cost-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: sirf di hui list solve karna, jisse pehla aur aakhri group kabhi nahi milte.

**Circle ko do baar likh kar kholo.**
