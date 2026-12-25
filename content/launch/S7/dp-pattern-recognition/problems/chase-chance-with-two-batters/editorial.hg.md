## Samasya

**Aakhri jodi ke target banane ka chance nikalo.**

```text
Input         Output
2 2           0.250000000
50 50 0 0 0
0 0 50 0 50
```

Sirf ek raasta jitata hai: A single le aur phir B 2 banaye. Dono chances 0.5 hain, to jawab 0.25.

## Samasya samjho

- Har batter ke paanch chances alag hain.
- Ball number matter karta hai, kyunki strike 6, 12, 18 vagairah balls ke baad badalti hai.
- Koi bhi out match turant khatam kar deta hai.

> **Note:** 6vi ball par single strike do baar badalta hai, to wahi batter phir khelta hai.

## Hal tak pahuncho

### Example 1: B rokta hai aur A maarta hai

Maan lo 2 balls aur 4 runs, A aadhi baar 4 maarta hai, warna 0 run. Sirf ball 2 se jeetne ka chance 0.5 hai. Ball 1 par 0.5 se turant jeet, ya 0.5 se aage badhkar 0.5 ka chance. Kul 0.75.

**Kyun ye example?** Isse dikhta hai ki state ka chance agli states ke chances ka weighted mel hai.

### Brute force

Har ball ke har result ko follow karo. Raaste balls ki power me 4 ki tarah badhte hain, 300 balls ke liye bahut zyada.

### Optimal

Bahut se raaste ek hi state par milte hain: ball number, chahiye runs aur striker. States ko aakhri ball se pehli tak solve karo. 0 runs wali state ki value 1 hai. Aakhri ball ke baad baaki states ki value 0 hai. Har state chaar chances ko agli state ki value se guna karke jodti hai; out kuch nahi jodta. Sirf agli ball ki values chahiye, to do rows kaafi hain.

## Code likho

Input padho, `winChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chase-chance-with-two-batters-run]]

Time complexity O(balls · runs) hai aur extra space O(runs) hai.

Aam galti: ye bhoolna ki over ki aakhri ball par single se wahi batter strike par rehta hai.

**Kai random steps ka chance states ki table hai jo ant se bharti hai.**
