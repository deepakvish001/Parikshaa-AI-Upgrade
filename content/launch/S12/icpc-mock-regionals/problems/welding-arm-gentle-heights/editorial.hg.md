## Samasya

**Simit step wali heights chuno jo seam ke jitna ho sake paas rahein.**

```text
Input     Output
4 1 2     3
2 6 3 1
```

2 se 6 ki taraf chadhaai 1 tak simit hai, to 3 units error tal nahi sakta.

## Samasya samjho

- `b_i` koi bhi integer ho sakta hai, par har step simit hai.
- Upar aur neeche jaane ki limits alag hain.
- Poori seam pata hai, to tip pehle se hil sakti hai.

> **Note:** Kisi point ki choice baad ke points par depend karti hai, isliye greedy fail hota hai.

## Hal tak pahuncho

### Example 1: pehle se hilna

Seam 0 9 9 9, limits 1 aur 1. Seam follow karne par heights 0 1 2 3 aur error 21. 7 se shuru karo to 7 8 9 9 aur error 8.

**Kyun ye example?** Pehla point thoda nuksaan sehta hai taaki teen points ka bada fayda ho.

### Brute force

Saari heights ki table me ek billion columns honge.

### Optimal

`f(h)` = aakhri height `h` ho to best error. Shuru me `|h - a_1|`. Ek step `f` ko `h - U` se `h + D` tak ke minimum se badalta hai. Convex `f` ke liye ye bas girne wale hisse ko `D` left aur chadhne wale ko `U` right sarkata hai. Phir `|h - a_i|` jodo, convex hi rehta hai. Minimum ke left ke break points max-heap me aur right ke min-heap me, har heap ka ek shift number. `a_i` minimum range ke bahar ho to error doori jitna badhta hai aur ek break point doosre heap me jaata hai.

## Code likho

Input padho, `leastError` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:welding-arm-gentle-heights-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono heaps ko ulta shift karna: left wala `D` neeche jaata hai, right wala `U` upar.

**Simit step ke saath convex cost bas do heaps hain jo door khisakte hain.**
