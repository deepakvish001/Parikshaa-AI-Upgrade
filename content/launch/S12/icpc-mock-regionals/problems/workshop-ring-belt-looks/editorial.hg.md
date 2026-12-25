## Samasya

**Gol belt par turn, mirror, swap aur look chalao, aur har look aur aakhri belt print karo.**

```text
Input            Output
5 4              40
10 20 30 40 50   30
1 2              30 20 10 50 40
4 1
2
4 1
```

2 ke turn se slot 1 par 40 aata hai. Phir mirror slot 1 me 30 le aata hai.

## Samasya samjho

- Turn har part ko hilata hai, par gol kram wahi rehta hai.
- Mirror me bhi padosi wahi rehte hain; sirf padhne ki direction ulti hoti hai.
- Sirf swap parts ka kram sach me badalta hai.

> **Note:** Ek billion tak ka turn `k mod n` ke turn jaisa hi hai.

## Hal tak pahuncho

### Example 1: mirror ke baad turn

Labels 1 2 3 4 lo. Mirror: slots 4 3 2 1 padhte hain, to start 3 aur step -1 rakhte hain. Ab 1 ka turn: slots 1 4 3 2 padhne chahiye. Naya start 3 - (-1)·1 = 4, yaani mod 4 me 0. Index 0 se ulta padhne par 1 4 3 2 milta hai.

**Kyun ye example?** Mirror ke baad turn ka sign palat jaata hai, aur zyadatar galti yahin hoti hai.

### Brute force

Har turn aur mirror par saare parts hilao. 50000 slots aur 50000 commands par ye 2.5 billion moves hain.

### Optimal

Array ko wahi rehne do. `start` (slot 1 ka index) aur `step` (1 ya -1) rakho. 0 se gina hua slot `s` index `(start + step·s) mod n` par hai. `k` ka turn `start` ko slot `-k` ke index par set karta hai. Mirror `start` ko slot `n-1` ke index par le jaata hai aur phir `step` palatta hai. Swap aur look yahi formula use karte hain. Ant me slots 0 se n-1 ek baar padho.

## Code likho

Input padho, `runBelt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:workshop-ring-belt-looks-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `step` se guna kiye bina `start` me se `k` ghatana, jo sirf pehle mirror tak chalta hai.

**Jab poora array saath hilta hai, to array nahi, padhne ka tareeka hilao.**
