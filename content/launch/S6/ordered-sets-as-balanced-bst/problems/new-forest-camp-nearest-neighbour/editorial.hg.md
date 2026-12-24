## Samasya

**Har naye camp ke liye pehle se lage sabse paas camp tak ki doori nikaalo.**

```text
Input            Output
5                -1 40 30 5 1
50 10 80 45 79
```

45 wala camp tab aata hai jab 10, 50 aur 80 maujood hain. Peeche 10 hai, doori 35, aur aage 50 hai, doori 5. Jawab 5 hai.

## Samasya samjho

- Camps sirf judte hain, kabhi hatte nahi.
- Sirf pehle wale camps gine jaate hain, to baad wale jawab nahi badal sakte.
- Pehle camp ka jawab `-1` hai.

> **Note:** Saare points ek saath sort karna kaafi nahi, kyunki usse baad wale camps pehle walon me mil jaate hain.

## Hal tak pahuncho

### Example 1: dono taraf camps

Camps 20, 90, 30 lo. Pehla -1 print karta hai. Doosra 20 se 70 door hai. 30 ke waqt set me 20 aur 90 hain: peeche se 10 milta hai aur aage se 60, to 10 print hota hai. Phir 30 set me judta hai.

**Kyun ye example?** Teesre camp ka sabse paas wala camp theek pehle laga hua camp nahi hai, isliye poora set chahiye.

### Brute force

Har naye camp ko saare purane camps se milao. 100000 camps ke liye ye karib 5 billion comparisons hain, bahut slow.

### Optimal

Sorted kram me predecessor se aur peeche ki har cheez aur bhi door hai, aur successor ke aage bhi yahi. To do elements kaafi hain. Naye point se chhota na hone wala pehla element dhoondho, use aur usse pehle wale ko dekho, chhoti doori lo, aur insert karo. Har camp O(log n) ka hai.

## Code likho

Input padho, `nearestCamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:new-forest-camp-nearest-neighb-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: set ke pehle element se peeche jaana, ya end wala element padhna. Pehle dekho ki dono taraf kuch hai.

**Ordered set me sabse paas wali value hamesha bagal me hoti hai.**
