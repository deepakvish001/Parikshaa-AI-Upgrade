## Samasya

**Gino ki kitni jagah raaste se milti hain, sirf maidan se, aur bilkul nahi.**

```text
Input   Output
5 5     2 2 1
2 3
3 4
-4 -2
6 0
0 -5
```

d = 5 hai. Do jagahon ko raaste par zyada se zyada 5 kadam chahiye, do aur seedhi line me 5 ke andar hain, aur (6, 0) dono tareekon se 6 door hai.

## Samasya samjho

- Gate `(0, 0)` hai, to farq seedhe `x` aur `y` hain.
- Theek `d` kadam bhi pahunchna maana jaata hai.
- Teeno counts ka jod `n` hota hai.

> **Note:** Seedhe east ya north wali jagah ke liye dono dooriyan barabar hain, to wo beech wale group me kabhi nahi aati.

## Hal tak pahuncho

### Example 1: har group me ek jagah

d = 10 lo. Jagah (4, 5) ko raaste par 9 kadam chahiye. Jagah (6, 7) ko raaste par 13 chahiye, par 36 + 49 = 85 zyada se zyada 100 hai. Jagah (8, 7) se 113 aata hai, jo 100 se zyada hai.

**Kyun ye example?** Ek hi d par teeno nateeje dikhte hain.

### Brute force

Har jagah ki dono lambaiyan exact square root se nikaalo. Ye pehle se ek pass hai; dhyan bas decimals se bachne ka hai.

### Optimal

Kyunki `(|x| + |y|)² = x² + y² + 2·|x|·|y| ≥ x² + y²`, seedhi line raaste wale chalne se kabhi lambi nahi, to sirf teen groups hain. Agar `|x| + |y| ≤ d` to jagah pehle group me hai. Warna, dono taraf zero ya zyada hain, to `√(x² + y²) ≤ d` wahi hai jo `x² + y² ≤ d²`. Ye values 2·10^18 tak jaati hain aur 64 bits me aati hain.

## Code likho

Input padho, `sortPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-walk-or-cross-the-ground-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: decimals me square root lena, ya west aur south wali jagahon ke liye absolute value bhoolna.

**Manhattan kam se kam seedhi doori jitni hai, aur squares se roots ke bina compare hota hai.**
