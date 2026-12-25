## Samasya

**Floor ke saath wo race stretches gino jo shuruaati rating se upar khatam hoti hain.**

```text
Input            Output
5 100 90         6
-20 15 -5 -8 4
```

Chhe stretches 100 se upar khatam hoti hain; unme se ek sirf isliye ki floor ne nuksaan kaat diya.

## Samasya samjho

- Har stretch phir se `start` se shuru hoti hai.
- Floor har race ke baad lagta hai.
- Theek `start` par khatam hona nahi ginta.

> **Note:** Floor sirf madad karta hai, to positive sum wali har stretch jeetti hi hai.

## Hal tak pahuncho

### Example 1: girna aur wapsi

Start 20, floor 18 aur changes -9, 5 lo. Dono races wali stretch 18 par aati hai aur phir 23. Uska sum -4 hai, par aakhri hissa 5 gap 2 se bada hai, to wo jeetti hai.

**Kyun ye example?** Yahi case seedhe prefix sums chhod dete hain.

### Brute force

Har stretch chalao. 100000 races par 5 billion stretches hain.

### Optimal

Final rating `max(start + sum(l..r), floor + sabse achha aakhri hissa)` hai. To stretch tab jeetti hai jab uska sum positive ho, ya koi aakhri hissa `gap = start − floor` se bada ho. Fixed r ke liye J wo aakhri j hai jahan `sum(j..r) > gap`; prefix minima ka stack ise deta hai. J tak ka har l jeetta hai. J ke baad wale l ke liye sirf sum matter karta hai: J se r − 1 tak ke prefix sums gino jo `pre[r]` se chhote hain. Ye counts Fenwick tree se offline nikaalo.

## Code likho

Input padho, `risingStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stretches-where-rating-rose-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: floor bhool kar sirf positive subarrays ginna, ya ek stretch do baar ginna.

**Floor wala walk apne sabse achhe suffix par khatam hota hai.**
