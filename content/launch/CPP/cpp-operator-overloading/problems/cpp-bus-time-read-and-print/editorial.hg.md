## Samasya

**Apne time type ko stream se padhwana aur likhwana kaise hota hai?**

```text
Input         Output
2             10:15 to 12:45 150
10:15 12:45   23:30 to 11:20 710
23:30 11:20
```

10:15 se 12:45 tak 150 minutes hain. 23:30 se 11:20 aadhi raat paar karta hai aur 710 minutes leta hai.

## Samasya samjho

- Time hamesha paanch characters ka hai, jahan chahiye aage zero ke saath.
- Line ek string stream mein banti hai, to operator ko mili hui stream mein hi likhna hai.

> **Note:** stream sign ke left mein hoti hai, isliye dono operators free functions hain.

## Hal tak pahuncho

### Example 1: do chhote numbers wala time

`06:04` padho. `in >> t.hour` 06 leta hai aur 6 deta hai, agla read `:` ko `char` mein leta hai, aur aakhri 4 deta hai. Likhne ke liye 6 / 10 aur 6 % 10 se `06`, phir `:`, phir `04`.

**Kyun ye example?** dono numbers 10 se chhote hain, to koi bhi chhoota zero dikh jaata hai.

### Brute force

Har time ko text ki tarah padho aur haath se digits mein kaato. Chalta hai, par time padhne wali har jagah wahi code dobara likhna padta hai.

### Optimal

`in >> a` ko `operator>>(in, a)` padha jaata hai, aur `out << a` ko `operator<<(out, a)`. Padhne wala `BusTime&` leta hai kyunki use bharta hai; likhne wala `const BusTime&` leta hai. Dono stream ko reference se return karte hain. Stream copy nahi ho sakti, aur chain ki agli kadi ko wahi stream chahiye.

## Code likho

Ek `BusTime` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: operator ke andar `cout` mein likhna; phir string stream khaali reh jaati hai.

**Stream lo, use karo, wahi wapas do.**
