## Samasya

**Kam se kam papers kaato taaki dono timetables ek jaise padhe jaayein.**

```text
Input   Output
mpcem   4
pmcbe
```

`mpcem` aur `pmcbe` me dono me milne wali sabse lambi list 3 letters ki hai, to 5 + 5 - 6 = 4.

## Samasya samjho

- Letters dono lists se kaate ja sakte hain.
- Bache hue ka kram nahi badalta.
- Kuch match na ho to khaali list bhi chalti hai.

> **Note:** Har letter kitni baar aata hai ye ginna kaafi nahi, kyunki kram maayne rakhta hai.

## Hal tak pahuncho

### Example 1: ek swap

`xy` aur `yx` lo. Sirf ek letter bach sakta hai, `x` ya `y`. To 2 + 2 - 2 = 2 letters katte hain.

**Kyun ye example?** Dono letters dono lists me hain, phir bhi sirf ek rakha ja sakta hai.

### Brute force

Har timetable se bach sakne wali har list banakar compare karo. 2000 papers par aisi 2^2000 lists hain.

### Optimal

Jo bachta hai wo common subsequence hai, aur lambi behtar hai. `row[j]` maano ab tak padhe `a` ke letters aur `b` ke pehle j letters ki best lambai. Naye letter par `b` me same letter ho to purani j - 1 wali value plus 1. Warna purani j wali aur nayi j - 1 wali me badi lo. Jawab n + m minus antim lambai ka dugna.

## Code likho

Input padho, `fewestStrikes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-sections-paper-order-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: common lambai do ki jagah ek hi baar ghataana.

**Sabse lamba common hissa rakho, baaki sab kaato.**
