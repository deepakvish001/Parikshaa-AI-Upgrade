## Samasya

**Har naye station ke liye un saare stations ke passengers jodo jinse na us tak koi route hai na usse un tak.**

```text
Input   Output
5       7
1 2 5   0
3 2 4   5
1 4 7   3
4 2 2   2
4 2 3
```

Stations 3 aur 5, 1 aur 4 ke beech aas paas hain, aur 6 aur 7, 4 aur 2 ke beech. To 3 ko station 5 ke 7 passengers milte hain, aur 5 ko badle me 5.

## Samasya samjho

- Jo station right edge se hatta hai wo khula rehta hai aur uske tracks bhi.
- Totals final metro ke hain, to baad ke stations bhi gine jaate hain.
- Stations 1 aur 2 sabse related hain aur unke passengers nahi hain.

> **Note:** Do unrelated stations me hamesha ek left aur ek right wala hota hai, kyunki koi tracks cross nahi karte.

## Hal tak pahuncho

### Example 1: do layer door ka station

Teen steps `1 2` lo, har ek ka apna station: 3, 4 aur 5. Pehli list 1, 5, 4, 3, 2 banti hai aur doosri 1, 3, 4, 5, 2. Teeno pairs ulte order me hain, to sab unrelated hain.

**Kyun ye example?** Station 5 edge se sirf station 4 ko hataata hai, par wo 3 se bhi unrelated hai.

### Brute force

Har station se search karo. 45000 stations par ye karib 4 billion steps hain.

### Optimal

Travel order me do lists rakho. Pehli me do unrelated stations ka right wala pehle aata hai, to naya station theek `a` ke baad jaata hai. Doosri me left wala pehle aata hai, to wo theek `b` se pehle jaata hai. Pair tabhi unrelated hai jab lists alag baat kahen. Pehli list par chalo aur doosri par Fenwick tree rakho: total pehli me pehle wale plus doosri me pehle wale minus do guna dono me pehle wale hai.

## Code likho

Input padho, `unrelatedPassengers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:passengers-with-no-route-eithe-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf un stations ko ginna jinhe naya station edge se hataata hai.

**Bina crossing ki drawing me reachability do orders ka ek jaisa hona hai.**
