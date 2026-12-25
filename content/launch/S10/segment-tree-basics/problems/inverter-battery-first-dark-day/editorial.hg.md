## Samasya

**Diye din aur charge se wo pehla din dhoondho jiske baad charge negative ho, jab plan badalta rehta hai.**

```text
Input       Output
4 3         4
3 -5 4 -6   2
2 1 3
1 2 -9
2 1 3
```

3 units se charge 6, 1, 5, -1 hota hai, to pehla jawab din 4 hai. Din 2 ke -9 hone par charge 6, -3 hota hai, to din 2.

## Samasya samjho

- Type 1 event ek din badalta hai.
- Sawaal din `l` ki subah `c` units se shuru hota hai.
- Theek 0 chalta hai.

> **Note:** Charge badhta aur ghatta hai, to running total par din ke liye binary search nahi chalta.

## Hal tak pahuncho

### Example 1: chhe din

Din -2, 1, -3, 4, -6, 2 lo aur din 1 par 3 units. Charge 1, 2, -1, to din 3 jawab hai. Din 1-2 ke block ka sum -1 aur lowest prefix -2 hai: 3 - 2 = 1, safe, phir charge 2. Din 3-4 ke block ka lowest prefix -3 hai, aur 2 - 3 0 se neeche, to uske andar jao.

**Kyun ye example?** Isme ek block skip aur ek block khulta hai.

### Brute force

Har sawaal par din ek-ek jodo: 40 crore steps tak.

### Optimal

Har block ka sum aur lowest prefix sum rakho. Shuru me charge `c` ho to battery andar tabhi marti hai jab `c + low < 0`. Warna block ke baad charge `c + sum`. Din `l` ke leaf se shuru karke right ki taraf bade safe blocks paar karo. Pehle unsafe block par neeche utro: left child safe ho to uska sum jodkar right jao, warna left. Jo leaf mile wahi din hai. Block ka lowest prefix left wale aur left sum plus right wale me se chhota hai.

## Code likho

Input padho, `darkDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inverter-battery-first-dark-da-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: din `l` ke total par binary search. Baad ka gain pehle ka dark din chhupa sakta hai.

**Running total ki pehli failure dhoondhni ho to sum aur lowest prefix rakho aur utro.**
