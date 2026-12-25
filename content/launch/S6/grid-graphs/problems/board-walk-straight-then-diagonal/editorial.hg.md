## Samasya

**`S` se `E` tak kam se kam moves batana jab seedhi aur tirchhi moves baari baari hon.**

```text
Input   Output
2 3     3
S.E
...
```

Move 1 neeche, move 2 tirchha upar row ke beech me, aur move 3 right `E` par. Isse chhota raasta nahi hai.

## Samasya samjho

- Pehli move seedhi hai.
- Move ka type sirf is par depend karta hai ki kitni moves ho chuki hain.
- Goal par seedhi ya tirchhi, kisi bhi move se utro to chalega.

> **Note:** Akela square ye nahi batata ki aage kya kar sakte ho.

## Hal tak pahuncho

### Example 1: ek square jo do baar kaam aaye

Khula 2 by 2 board lo, `S` upar left aur `E` uske neeche. Ek seedhi move neeche `E` par le jaati hai. Ab `E` neeche right me rakho. Neeche jao, phir tirchha upar right, phir neeche `E` par: 3 moves. Pehle right jaakar tirchha neeche left aur phir right bhi 3 moves hai, isse kam kabhi nahi.

**Kyun ye example?** Isse dikhta hai ki goal paas ho tab bhi turn ki wajah se alag raasta lena pad sakta hai.

### Brute force

t moves ke baad mumkin squares ka set rakho aur har t ke liye dobara banao. Lambe board par t ki bahut values chahiye, aur har set board jitna bada ho sakta hai.

### Optimal

State ko square plus moves ki parity maano, to states squares se sirf dugne hain. Parity 0 se chaar seedhe steps lo, parity 1 se chaar tirchhe, aur parity palat do. Queue states ko moves ke kram me deti hai, isliye `E` par pehli baar utarna hi jawab hai. Queue khaali ho jaaye to -1.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:board-walk-straight-then-diago-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: har square ka ek hi visited mark rakhna, jisse doosra kaam ka visit chhoot jaata hai.

**Agar niyam jagah ke alawa kisi aur cheez par depend karein, to us cheez ko state me daalo.**
