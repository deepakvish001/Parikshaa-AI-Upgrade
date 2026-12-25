## Samasya

**Wo slot pairs gino jinka gcd unke codes ke gcd ke barabar ho.**

```text
Input     Output
4         5
5 6 3 8
```

Codes 5 6 3 8 me sirf slots 2 aur 3 niyam todte hain, to 6 me se 5 pairs gine jaate hain.

## Samasya samjho

- Dono gcd barabar hone chahiye, sirf dono ka 1 hona nahi.
- Slots 1 se number hote hain.
- Jawab lagbhag 1.25 · 10^9 tak ja sakta hai.

> **Note:** Saare pairs compare karna lagbhag 1.25 · 10^9 pairs hai.

## Hal tak pahuncho

### Example 1: ek layer

Codes 3 4 5 8 lo. g = 2 me slots 2 aur 4 aate hain: aadha karne par slot hisse 1, 2 aur code hisse 2, 4. Slot hisse coprime hain par code hisse 2 share karte hain, to ye layer kuch nahi jodti. g = 1 me (1,2), (1,3), (1,4), (2,3), (3,4) sab sahi hain, to jawab 5 hai.

**Kyun ye example?** Isse dikhta hai ki layer ke andar dono taraf coprime hona chahiye.

### Brute force

Har pair ko do gcd se test karo. 50000 slots par bahut slow.

### Optimal

Common value g wale pair ke dono slots aur dono codes g se divide hote hain, aur divide karne ke baad dono gcd 1 hote hain. Har coprimality ko mu ke sum se likho. Fix g aur d par slots wo members hain jinka reduced number d ka multiple hai; unme squarefree divisors e ke counter se coprime reduced codes wale pairs gino. mu(d) guna karke jodo. Kaam g aur d par harmonic sum hai.

## Code likho

Input padho, `countEchoPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-slots-and-codes-with-equ-run]]

Time complexity O(n log² n + total divisor work) hai aur extra space O(V log V) hai.

Aam galti: Do coprimality conditions me se sirf ek check karna, ya chhote g par ruk jaana.

**Do coprimality conditions matlab do Möbius sums, ek ke andar doosra.**
