## Samasya

**Dino ke wo stretches gino jinme total sona ≥ chaandi ≥ taamba ho.**

```text
Input   Output
3       2
5 3 1
1 4 4
6 2 3
```

Sample 1 me sirf din 1 akela aur teeno din saath pass hote hain, to ginti 2 hai.

## Samasya samjho

- Stretch ko uske total se parkha jaata hai, din din se nahi.
- Barabar totals allowed hain.
- Ginti 800 million tak ja sakti hai.

> **Note:** P ko sona minus chaandi ka running total aur Q ko chaandi minus taamba ka likho, din 1 se pehle 0.

## Hal tak pahuncho

### Example 1: do bhaari din

Din (1, 3, 0) aur (5, 1, 2) lo. P hai 0, -2, 2 aur Q hai 0, 3, 2. Boundary 0 se 2 tak P aur Q dono upar, to dono din saath achhe hain.

**Kyun ye example?** Pehla din akela fail hai, par jodi pass hai.

### Brute force

Har shuruaat se ek ek din badhao. Ye 800 million steps hain.

### Optimal

i+1 se j tak ka stretch theek tab achha hai jab P_i ≤ P_j aur Q_i ≤ Q_j. i < j ke saath ye teen direction ki dominance hai. Indexes ko do hisson me baanto, dono solve karo, phir P se sort karke sweep karo aur left hisse ke Q ek Fenwick tree ya sorted list me rakho.

## Code likho

Input padho, `goodStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jeweller-day-book-three-metals-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: din 1 se pehle wali boundary bhool jaana.

**Sums par do shartein, prefix point ke do coordinates hain.**
