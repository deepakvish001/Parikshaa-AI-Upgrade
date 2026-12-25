## Samasya

**Dinon ka aisa daura chuno ki jin companies ki theek ek drill andar hai unke tohfe, roz ki fee ghatakar, sabse zyada hon.**

```text
Input     Output
8 2 3     6
7 2
2 3 5 6
6 1
3 8
5 1
7 8
```

Din 3 se 8 ka daura har company ki ek drill dekhta hai. Tohfe 18 hain, chhe din ka kharch 12 hai, aur 6 bachta hai.

## Samasya samjho

- Drill tabhi ginti me hai jab uske saare din daure ke andar hon.
- Ek company ki do drills andar hon to kuch nahi milta.
- Jawab 0 se neeche nahi jaata, kyunki governor ghar par reh sakta hai.

> **Note:** "Theek ek" ka matlab hai ki lamba daura tohfa kho bhi sakta hai. Isliye achhe daure ko dheere dheere badhana kaam nahi karta.

## Hal tak pahuncho

### Example 1: ek company ki teen drills

Drills 4-8, 5-10 aur 6-7 lo, aur tohfa 20. Pehla din 6 ho to sirf end 7 pata hai, to aakhri din 7 aur uske baad tohfa milta hai. Pehla din 5 ho to ends 7 aur 10 hain, to din 7 se 9 par milta hai. Pehla din 4 ho to ends 7 aur 8 hain, to sirf din 7 par milta hai.

**Kyun ye example?** Aakhri drill ka end do purane ends ke beech hai. Wo sirf doosra sabse chhota end badalta hai, aur ye case aasani se chhoot jaata hai.

### Brute force

Pehle aur aakhri din ke saare jode try karo aur andar ki drills gino. 60000 dinon me 1.8 billion jode hain, ginti se pehle hi.

### Optimal

Pehla din `L` fix karo. Company ki wo drills dekho jo `L` ya uske baad shuru hoti hain, aur unke do sabse chhote ends `r1 ≤ r2` lo. Tohfa theek aakhri din `r1` se `r2 − 1` par milta hai. `L` ek din left jaaye to nayi drills `r1` ya `r2` ko sirf chhota kar sakti hain, isliye har drill zyada se zyada teen badlav karti hai. Har aakhri din par pichhle din se value ka badlav rakho. Har node me sum aur best prefix sum wala segment tree is `L` ka best aakhri din deta hai.

## Code likho

Input padho, `bestVisit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:governor-visit-one-drill-each-run]]

Time complexity O((days + n) log days) hai aur extra space O(days + n) hai.

Aam galti: sirf sabse chhota end rakhna. Tab do ya zyada drills wali company bhi tohfa deti hui gini jaati hai.

**Jab group theek ek par deta hai, to uske do sabse chhote ends sab kuch bata dete hain.**
