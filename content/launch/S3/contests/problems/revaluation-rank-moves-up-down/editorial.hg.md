## Samasya

**Gino ki kitne students ka rank behtar hua aur kitno ka kharab.**

```text
Input         Output
4             1 1
50 70 40 90
60 55 40 90
```

Pehli list se ranks 3, 2, 4, 1 bante hain aur doosri se 2, 3, 4, 1. Ek student upar gaya aur ek neeche.

## Samasya samjho

- Dono lists me students ek hi order me hain.
- Rank me sirf strictly bade marks gine jaate hain, isliye barabar marks ka rank ek hota hai.
- Behtar rank matlab chhota number.

> **Note:** Rank sabke marks par depend karta hai, sirf apne marks par nahi.

## Hal tak pahuncho

### Example 1: tie jo tootta hai

Pehle marks 8, 8, 5 aur baad ke marks 9, 8, 5 lo. Pehle ranks 1, 1, 3 hain. Baad me ranks 1, 2, 3 hain. Doosre student ke marks wahi rahe par rank gir gaya, to jawab 0 behtar aur 1 kharab hai.

**Kyun ye example?** Isse dikhta hai ki student ke apne do marks milaane se ginti galat aati hai.

### Brute force

Har student ke liye dono lists me bade marks gino. 50000 students par ye karib 5 billion comparisons hain, jo bahut slow hai.

### Optimal

Original lists rakho aur har ek ki copy sort karo. Sorted copy me `x` se badi pehli value ki binary search batati hai ki kitne bade hain, to rank wo ginti plus 1 hai. Har student ke dono rank nikaalo aur milaao.

## Code likho

Input padho, `rankMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:revaluation-rank-moves-up-down-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: list ko hi sort kar dena aur bhool jaana ki kaun sa mark kiska tha, ya barabar marks walon ko alag rank dena.

**Jab order bhi chahiye aur positions bhi yaad rakhni hain, to copy sort karo.**
