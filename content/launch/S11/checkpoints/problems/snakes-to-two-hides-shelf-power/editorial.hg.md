## Samasya

**Har saanp ke liye do hides me se ek chuno ki koi shelf aur koi power line do baar use na ho.**

```text
Input     Output
3         YES
1 2 1 1   ABB
1 3 2 4
3 4 4 1
```

Saanp 1 dono tarah shelf 1 leta hai, jisse saanp 2 B par jata hai, phir saanp 3 B par, aur saanp 1 line 2 par.

## Samasya samjho

- Ek hide ek shelf aur ek power line leti hai.
- Same number wali shelf aur line alag cheezein hain.
- Ek saanp ki dono hides me shelf ya line same ho sakti hai, ya dono bilkul same.

> **Note:** Har faisle ki do values hain aur har niyam do faislon ko saath me mana karta hai, yahi 2-SAT hai.

## Hal tak pahuncho

### Example 1: ek shelf jise teen saanp chahte hain

Choices x, y, z teeno shelf 7 leti hain. Helper s1 true hai agar x li gayi, to uske baad y mana hai. Helper s2 true hai agar s1 ya y hai, to uske baad z mana hai. Paanch arrows aur unke ulte kaafi hain, x aur z ke beech seedha niyam nahi chahiye.

**Kyun ye example?** Isse dikhta hai ki chain kaise yaad rakhti hai ki shelf pehle hi li ja chuki hai.

### Brute force

Backtracking se saari choices try karo. 20000 saanpon par 2 ki power 20000 tries tak lag sakti hain.

### Optimal

Har saanp ka ek Boolean variable banao. Har shelf aur line ke liye use karne wale literals ki list banao. List par har literal ke saath ek helper jodo, matlab pehle wala ya ye wala liya gaya: literal helper ko imply karta hai, pichhla helper is helper ko imply karta hai aur is literal ko mana karta hai. Har contrapositive bhi jodo. Strongly connected components nikaalo; variable aur uska negation ek component me ho to NO, warna har saanp ka wo literal lo jiska component Tarjan ki ginti me pehle aata hai.

## Code likho

Input padho, `placeSnakes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:snakes-to-two-hides-shelf-powe-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Bheed wali shelf par har jode ka clause likhna, jo quadratic hai.

**Kai me se zyada se zyada ek, iska matlab helpers ki chain hai, saare jode nahi.**
