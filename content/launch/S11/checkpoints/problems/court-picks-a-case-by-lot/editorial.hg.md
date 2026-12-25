## Samasya

**Har case ka expected closing day batao jab har din ek random khule case ki sunwai hoti hai.**

```text
Input     Output
4         2.8750000 2.8750000 5.6250000 2.8750000
1 1 3 1
```

Teeno chhote cases ek jaise hain, to unke jawab barabar hain. Har ek apni sunwai aur average me doosre har case ka ek hissa intezaar karta hai.

## Samasya samjho

- Sirf khule cases nikalte hain, to band cases aur din nahi lete.
- Case `i` ka closing day tab tak hui sunwaiyon ki ginti hai.
- Barabari ho hi nahi sakti: din me ek sunwai.

> **Note:** Saari bachi sunwaiyon wala state store karne ke liye bahut bada hai.

## Hal tak pahuncho

### Example 1: do cases

Needs 1 aur 2 lo. Case 1 day 1 par 1/2 chance se band hota hai, day 2 par 1/4 se, warna day 3 par. Average 1.75 hai, jo uski apni 1 sunwai aur case 2 ki 0.75 sunwai hai.

**Kyun ye example?** Isme jawab har doosre case ke hisse me toot-ta dikhta hai.

### Brute force

Bachi sunwaiyon ka har vector rakho aur agli parchi par average lo. Vectors ki ginti saari needs ka product hai.

### Optimal

`i` ka closing day `need[i]` plus tab tak har doosre case `j` ko mili sunwaiyan hai. Expectation judti hai, to ek baar me ek `j` lo. Teesre cases ko jaane wali parchiyan na `i` ko badalti hain na `j` ko; baaki me har ek fair coin hai. `f(a, b)` ko `i` ki `a` sunwaiyon se pehle `j` (jise `b` chahiye) ki expected sunwaiyan maano. Tab `f(a, b) = (f(a-1, b) + f(a, b-1) + 1) / 2`, aur `a` ya `b` zero ho to zero. Ek row rakho, aur har `a` ke liye `count[b] · f(a, b)` jodo. Khud case ke liye `f(need[i], need[i])` ek baar ghatao.

## Code likho

Input padho, `closingDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-picks-a-case-by-lot-run]]

Time complexity O(n + M^2), M is the largest need hai aur extra space O(M) hai.

Aam galti: `need[i]` ke saath case ki apni table entry bhi jodna.

**Jab sirf sum ki expected value chahiye, to ek baar me do cheezein dekho.**
