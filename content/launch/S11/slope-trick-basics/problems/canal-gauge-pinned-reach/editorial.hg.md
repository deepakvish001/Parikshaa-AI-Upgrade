## Samasya

**Har plan me ek reach ko ek level par fix karo aur levels non-decreasing banane ka sabse kam kaam nikaalo.**

```text
Input   Output
3 2     5
4 2 6   2
3 9
3 6
```

Plan 1 me reach 3 par 9 hai. Pehli do reaches, 4 aur 2, ko girna band karne me 2 unit lagte hain aur reach 3 3 hilti hai, kaam 5. Plan 2 me reach 3 par 6 hi rehta hai, to sirf wahi 2 unit lagte hain.

## Samasya samjho

- Plan ek pair `(k, x)` hai: reach k theek x par khatam honi chahiye.
- Plans ek doosre ko affect nahi karte.
- Kaam sabhi reaches me hile hue cm ka jod hai.

> **Note:** Ek reach fix karne se canal do alag problems me bat jaati hai. Baaya hissa x se zyada na ho aur daaya hissa x se kam na ho.

## Hal tak pahuncho

### Example 1: girti canal ke beech me ek pin

Levels 7, 5, 3 lo aur reach 2 ko 4 par pin karo. Baayi taraf reach 1 zyada se zyada 4 ho, to kharch 3. Daayi taraf reach 3 kam se kam 4 ho, to kharch 1. Reach 2, 5 se 4 par aati hai, kharch 1. Total 5.

**Kyun ye example?** Pin ki wajah se dono taraf hilna padta hai, aur ek taraf doosri ko nahi jaanti.

### Brute force

Har plan ke liye reaches aur saare levels par table chalao. Ye q times n times 10^6 steps hai, namumkin.

### Optimal

P(x) maano k se pehle wale reaches ka sabse sasta kaam jab sab levels x se zyada na hon. Slope-trick pass un points ka max-heap rakhta hai jahan slope badalta hai. Minimum ek variable me rehta hai, aur P(x) = best + x se bade points b ka (b - x) ka jod. Yani step k par, reach k jodne se pehle, poora function haath me hai. Wahi points counts aur sums wale Fenwick tree me rakho aur us k ke saare plans ka jawab do. Canal ko negate aur reverse karne se "kam se kam x" ban jaata hai "zyada se zyada -x", to ek hi routine dono taraf chalta hai.

## Code likho

Input padho, `pinnedCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canal-gauge-pinned-reach-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: har taraf ka sirf minimum rakhna, ya reach k jodne ke baad heap padhna.

**Slope-trick heap poora function hai, sirf uska minimum nahi.**
