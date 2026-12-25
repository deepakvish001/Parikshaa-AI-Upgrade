## Samasya

**Jab har naye trip ka diesel ek baar lagta hai, tab sabse badi kamai nikalo.**

```text
Input      Output
4 5        8
8 -2 6 1
```

Chaaron din bahar rehne par catch 13 aur diesel ek baar 5, to jawab 8.

## Samasya samjho

- `catch[i]` tabhi ginta hai jab naav din `i` par samundar me ho.
- `diesel` har trip ke pehle din ek baar lagta hai.
- Jawab 0 se kam nahi hota, kyunki naav ruk sakti hai.

> **Note:** Trip ke beech ka ek kharab din sehna theek ho sakta hai, kyunki dobara nikalne par diesel phir lagta hai.

## Hal tak pahuncho

### Example 1: chhota gaddha jo jhelna behtar hai

Diesel 10 aur catch 20, -1, 20 lo. Ek trip 39 me se 10 ghata kar 29 deta hai. Do trip 40 me se 20 ghata kar 20 dete hain.

**Kyun ye example?** Isse dikhta hai ki naya start mehenga ho to har negative din ko chhod dena galat hai.

### Brute force

Sea days ka har set aazmao, aur har silsile ka ek diesel gino. 2 ki power n sets hain, 100000 dinon ke liye bahut zyada.

### Optimal

Din ke ant me naav `harbour` me hoti hai ya `sea` me. Naya `harbour` kal ke do total me se bada hai. Naya `sea` aaj ka catch jodta hai: ya to samundar me ruke rehne par, ya harbour se diesel dekar nikalne par, jo bada ho. `harbour` ko 0 aur `sea` ko namumkin se shuru karo.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boat-trips-with-harbour-diesel-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har sea day par diesel ghatana. Ye sirf harbour se sea jaane par lagta hai.

**Kharcha do states ke beech wale arrow par lagao, state par nahi.**
