## Samasya

**Bahar ke points ke wo pairs gino jinka segment disc se hokar nahi jaata.**

```text
Input   Output
4 5     2
6 0
-6 0
0 6
6 8
```

Keel (6, 8) upar daayin taraf hai aur rim ka wo hissa dekhti hai jo (6, 0) aur (0, 6) bhi dekhte hain. Kisi aur do keelon ka koi hissa common nahi.

## Samasya samjho

- Rim ko chhoona allowed hai.
- Keelein ek doosre ko nahi rokti.
- Jawab lagbhag 5 · 10^9 tak ja sakta hai, to 64-bit integer chahiye.

> **Note:** Segment ki jagah line check karne se ek ke peeche ek khadi keelein reject ho jaati hain.

## Hal tak pahuncho

### Example 1: ek taraf do keelein aur ek saamne

Radius 2 aur keelein (4, 0), (5, 1), (−4, 0) lo. Pehli do rim ka lagbhag wahi daayan hissa dekhti hain, to arcs milte hain aur wo bandh sakti hain. Teesri sirf baayan hissa dekhti hai, aadhe chakkar door. Uska arc kisi se nahi milta, to jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki sab kuch arcs tay karte hain, tab bhi jab ek arc doosre ke andar ho.

### Brute force

Har pair ke liye segment ka centre ke sabse paas wala point integers se nikaalo. Ye exact hai par lagbhag 5 billion pairs hain.

### Optimal

d doori wali keel wo rim points dekhti hai jinki tangent line ke doosri taraf wo khadi hai. Wo keel ki direction ke dono taraf `acos(R/d)` ka arc hai. Agar do keelein koi common rim point dekhti hain to dono us tangent ke paar hain, to dhaaga bhi. Agar dhaaga disc se bachta hai to koi tangent line use disc se alag karti hai, to dono wo point dekhti hain. Ab milne wale arcs gino. Har arc aadhe chakkar se chhota hai, to do milne wale arcs me se theek ek ka start doosre ke andar hota hai, jab tak starts barabar na hon. Starts sort karo, ek chakkar pehle aur baad ki copies jodo, aur binary search karo.

## Code likho

Input padho, `countThreads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:threads-around-the-round-top-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: angle zero paar karne wale arcs bhoolna, rounding se chhoone wale arcs khona, ya barabar starts ko do baar ginna.

**Segment disc se tabhi bachta hai jab dono sire rim ka ek common point dekh sakein.**
