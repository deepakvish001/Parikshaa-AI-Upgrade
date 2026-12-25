## Samasya

**Batao `t` passes ke baad parchi kahan hai, ya 0 agar wo table par pahunch gayi.**

```text
Input    Output
6 1 10   5
RRRRRL
```

Seat 1 se parchi right chal kar 4 seconds me seat 5 par jaati hai. Seat 6 waapas 5 ko point karti hai, to wo jhoolti hai. 6 seconds bache hain, to wo phir seat 5 par hoti hai.

## Samasya samjho

- Har seat ki ek fixed direction hai.
- Table tak seat 1 se left ya seat `n` se right dene par pahunchte hain.
- `t` 10^15 tak ho sakta hai, to har second ek pass bahut slow hai.

> **Note:** Jab agle student ka letter alag ho, to wo pakka seedha waapas point kar raha hai.

## Hal tak pahuncho

### Example 1: left side par jhoolna

Line `RLL`, parchi seat 3 se 4 seconds ke saath shuru hoti hai. Seat 2 par pahunchti hai, 3 seconds bache. Seat 2 kehti hai L, to seat 1. Seat 1 kehti hai R: seats 1 aur 2 jhoolti hain. Seat 2 par 3 seconds bache the, odd, to wo seat 1 par khatam hoti hai.

**Kyun ye example?** Chalna aur jhoolna dono hote hain, aur parity jhoolna milne ke waqt se ginni hai.

### Brute force

Har second simulate karo. Ye 10^15 passes tak hai.

### Optimal

Parchi ko tab tak chalao jab tak agle student ka letter same hai. Har aisa pass ek hi direction me aage jaata hai, to ye n se kam hain. Agli seat line ke bahar ho to jawab 0 hai. Agle student ka letter alag ho to dono hamesha jhoolte hain: bache seconds odd hon to agli seat, even hon to yahi seat. Time pehle khatam ho jaaye to aap jawab par hi ho.

## Code likho

Input padho, `whereIsChit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-hall-passing-chit-positio-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: bache seconds ki jagah shuru wale `t` ki parity lena, ya `t` ko 32-bit integer me rakhna.

**Bahut zyada steps ka matlab aksar ye hota hai ki raasta jaldi repeat karta hai, to loop dhoondo.**
