## Samasya

**Student kitni alag plates bana sakta hai, modulo `1000000007`.**

```text
Input     Output
2         14
2 2 3
3 1 4 2
```

Pehla type 2 × 3 = 6 plates deta hai aur doosra 1 × 4 × 2 = 8. Ek plate sirf ek type ki hoti hai, isliye jawab 14 hai.

## Samasya samjho

- Har line ek thali type hai, aur usme har number ek section hai.
- Ek plate me ek type, aur us type ke har section se ek dish.
- Kisi section me 0 dishes hon to wo type koi plate nahi deta.

> **Note:** Ek jaise numbers wale do types bhi do alag types hain, isliye dono gine jaate hain.

## Hal tak pahuncho

### Example 1: do chhote types

Ek type me sections 3 aur 2 hain, doosre me ek section 4 ka. Pehle type me 3 dal me se har ek, 2 sabzi me se har ek ke saath ja sakti hai, to 6 plates. Doosra 4 plates deta hai. Kul 10.

**Kyun ye example?** Isme dono niyam saath dikhte hain: type ke andar guna, types ke beech jod.

### Brute force

Har plate ek ek karke banao aur gino. 1000 dishes ke 17 sections wale type me itni plates hain ki koi computer list nahi kar sakta.

### Optimal

Agar pehle choice ke `a` options hain aur har ek ke saath agle ke `b` options, to `a × b` jode bante hain. Ye product rule hai, aur ye saare sections par chalta hai. Alag types ki plates kabhi ek nahi hoti, isliye unki ginti seedhi jud jaati hai. Ye sum rule hai. Product aur sum me remainder har step par le sakte ho, isliye dono values `1000000007` se chhoti rakho.

## Code likho

Input padho, `countPlates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-thali-plate-count-run]]

Time complexity O(S), S is the total number of sections hai aur extra space O(1) extra hai.

Aam galti: type ke andar counts ko jodna, ya remainder sirf aakhir me lena.

**"Ye aur phir wo" me guna, "ye ya wo" me jod.**
