## Samasya

**Computer 1 se computer n tak sabse kam hops batao jab do radio links lagataar nahi ho sakte.**

```text
Input   Output
4 4     2
1 2 1
2 4 0
1 3 0
3 4 1
```

Route 1, 2, 4 me pehle radio link aur phir cable hai, jo allowed hai, to jawab 2 hai.

## Samasya samjho

- Niyam lagataar do hops ka hai, radio hops ki kul ginti ka nahi.
- Computer par do baar ja sakte hain, aur cable par aage peeche jaana do radio hops ke beech rukne ka sahi tareeka hai.
- Ek hi computer ho to jawab 0 hai.

> **Note:** Har computer ko ek baar mark karne wali seedhi search galat hai, kyunki tum kaise aaye isse agla kadam badalta hai.

## Hal tak pahuncho

### Example 1: ek cable spur

Links 1-2 radio, 2-4 radio aur 2-3 cable hain. 1, 2, 4 allowed nahi. 1, 2, 3, 2, 4 allowed hai aur 4 hops leta hai, halaanki computer 2 par wapas aata hai.

**Kyun ye example?** Sabse chhota sahi route ek computer par do baar jaata hai, isliye har computer ka ek visited mark fail hota hai.

### Brute force

Sab links ko baar baar relax karo jab tak koi ginti na sudhre. 50000 computers ki chain ko 50000 links ke karib 50000 rounds chahiye.

### Optimal

State ek pair hai: computer, aur kya aakhri hop radio tha. Sirf 2n states hain. Computer 1 se cable arrival maankar breadth-first search chalao. Radio arrival se radio links chhod do. Computer n ki koi state jab pehli baar queue se nikle wahi jawab hai, aur queue pehle khali ho jaye to -1.

## Code likho

Input padho, `fewestHops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-relay-no-two-radio-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har computer ka ek hi visited flag rakhna, ya abhi chhode computer par wapas jaane se rokna.

**Agar niyam history par depend karte hain, to history ka wahi hissa state me daalo.**
