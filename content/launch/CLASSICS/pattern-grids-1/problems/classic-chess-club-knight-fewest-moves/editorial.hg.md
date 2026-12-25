## Samasya

**Endless board par (0, 0) se (x, y) tak knight ke kam se kam moves batao.**

```text
Input   Output
2 1     1
```

2 aur 1 ka ek jump seedha (2, 1) hai.

## Samasya samjho

- Ek move ek number ko 2 se aur doosre ko 1 se badalta hai.
- Negative squares bhi normal squares hain.
- Har square tak pahuncha ja sakta hai, to jawab hamesha hota hai.

> **Note:** Board ke kinare nahi hain, to plain search ko rukne ka niyam aur target ke paas rehne ka tareeka chahiye.

## Hal tak pahuncho

### Example 1: paas ka square jo paas nahi

Target (1, 1) lo. Koi ek jump wahan nahi le jaata. Pehle (2, -1) par jump karo, phir pehle number me 1 peeche aur doosre me 2 aage karke (1, 1) milta hai. Jawab 2 hai, aur raaste me negative number aaya.

**Kyun ye example?** Start ke paas wale squares door walon se alag behave karte hain, aur raasta positive quarter se bahar gaya.

### Brute force

(0, 0) se har direction me level by level search karo jab tak target na dikhe. Ye sahi hai, par ye chaaron quarters ke squares dekhta hai, jinme se kai target se door le jaate hain.

### Optimal

x ya y ka sign palatne se har path ka mirror ban jaata hai, isliye sirf (|x|, |y|) matter karta hai. Shortest path ko start se target wale box se 2 square se zyada bahar kabhi nahi jaana padta, to usi box me breadth-first search chalao. Jis square par pehli baar pahunche, wahi uska kam se kam move count hai. Interviewer aage formula ya bahut saari queries maang sakta hai: tab ek table ek baar bharo aur har query lookup se do.

## Code likho

Input padho, `fewestKnightMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-chess-club-knight-fewe-run]]

Time complexity O(m²), m = max(|x|, |y|) hai aur extra space O(m²) hai.

Aam galti: absolute value lene ke baad negative squares ko mana kar dena. Tab (1, 1) ko zarurat se zyada moves lagte hain.

**Symmetry se plane ko fold karo, par box ke aas paas chhota margin rakho.**
