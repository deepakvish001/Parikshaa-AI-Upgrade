## Samasya

**Wo sabse lambi din ki run batao jisme ek dish har din ho, aur wo dish.**

```text
Input     Output
4         3 2
3 7 6 4
```

Dish 1 din 1 aur 2 par, dish 2 din 1 se 3 aur dish 3 din 2 se 4 par hai. Sabse lambi run 3 din ki hai, dish 2 aur 3 ki, to jawab 3 2 hai.

## Samasya samjho

- Din ke number ka bit j - 1 batata hai ki dish j li ya nahi.
- Ek hi dish poore stretch me honi chahiye; neighbours ka milna kaafi nahi.
- 0 wala din kisi loyal stretch me nahi aa sakta.

> **Note:** "Kya koi dish har din hai?" ek baar me ek dish ke liye poochha ja sakta hai.

## Hal tak pahuncho

### Example 1: jaldi shuru hone wali dish

Numbers 1, 3, 2, 2 lo. Dish 1 din 1 aur 2 par hai: run 2. Dish 2 din 2, 3 aur 4 par: run 3. Jawab 3 2. Din 3 par restart hone wala running AND bhool jaata ki dish 2 din 2 se shuru hui thi.

**Kyun ye example?** Ye wo case hai jahan fail hone wale din par stretch kaatne se pehle ki shuruaat kho jaati hai.

### Brute force

Har din se shuru karke badho jab tak numbers ka AND 0 nahi. Lagbhag n² steps.

### Optimal

Stretch ka AND 0 nahi tabhi hota hai jab kam se kam ek bit uske har number me on ho. To sabse lamba loyal stretch kisi ek bit ki sabse lambi run hai. 20 bits me se har ek ke liye dinon par counter chalao: bit on ho to 1 jodo, warna 0. Best ko tabhi badlo jab counter strictly bada ho; bits dish 1 se upar try hote hain, to barabari apne aap chhoti dish ko milti hai.

## Code likho

Input padho, `longestLoyalty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-card-same-dish-every-day-run]]

Time complexity O(20 · n) hai aur extra space O(1) hai.

Aam galti: ek running AND rakhna aur 0 hote hi current din se dobara shuru karna.

**Condition bits ki ho to ek baar me ek bit dekho.**
