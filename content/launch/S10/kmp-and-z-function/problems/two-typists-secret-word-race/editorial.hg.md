## Samasya

**Best play me typing race kaun jeetta hai, aur kitne letters ke baad.**

```text
Input   Output
aba     Meena 3
bb
ab
b
```

Meena `a` type karti hai, Raju ko `b` type karna padta hai, aur Meena teesre letter se `aba` poora karti hai.

## Samasya samjho

- Strip ke lagataar letters se hi word banta hai.
- Player ko doosre ka word poora karna pad sakta hai.
- `Draw` ka matlab hai ki strip hamesha type hoti reh sakti hai.

> **Note:** Strip ke baare me bas itna matter karta hai ki uska ant har word ko kitna match karta hai.

## Hal tak pahuncho

### Example 1: ek majboori wala ant

a = `b`, b = `cc` lo aur dono keys sirf `c`. Meena `c` type karti hai. Phir Raju `c` type karta hai, aur strip `cc` se Raju 2 letters me jeet jaata hai.

**Kyun ye example?** Isse dikhta hai ki jiske paas doosri key nahi, use madad karni padti hai, aur aakhri typist ka jeetna zaroori nahi.

### Brute force

Strip ke har ant ko position maano aur marking ke rounds dohrao. Lambe words me positions aur rounds dono bahut zyada ho jaate hain.

### Optimal

Har word ka KMP automaton banao, to har letter dono matched lengths ko ek step me badalta hai. Pairs utne hi ban sakte hain jitne dono words ke prefixes hain. Baari jodo aur moves likh lo. Do khatam positions se shuru karke ulta chalo. Position apne mover ke liye jeeti hai jab ek move aisi jeet tak jaaye. Wo haari hai jab uski bachi unsolved moves 0 ho jaayein. Length ke order me process karne se winner tez aur loser dheema apne aap ho jaata hai.

## Code likho

Input padho, `raceWinner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-typists-secret-word-race-run]]

Time complexity O(26 · (|a| + |b|)) hai aur extra space O(26 · (|a| + |b|)) hai.

Aam galti: haari position ki length pehli losing move se lena. Loser sabse lambi wali chunta hai.

**Strip ko matching states se badal do to endless game ek chhota graph ban jaata hai.**
