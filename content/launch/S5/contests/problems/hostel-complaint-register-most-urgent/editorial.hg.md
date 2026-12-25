## Samasya

**Warden ki har visit ke liye batao ki us minute kaunsi baaki complaint ki urgency sabse badi hai.**

```text
Input   Output
7       1 2 3 -1
0 9 0
0 4 1
1 5 0
3 0 0
6 0 0
6 0 0
8 0 0
```

Minute 3 par badhne wali complaint sirf 7 par hai, to 9 wali ruki complaint jeet-ti hai. Minute 6 par wo 10 tak pahunch kar 5 wali ko peeche chhod deti hai.

## Samasya samjho

- `u > 0` wali line complaint jodti hai. `u = 0` wali line ek hataati hai.
- Minute `t` par likhi badhne wali complaint ki urgency `u + (now - t)` hai.
- Khaali register par visit ka jawab `-1` hai.

> **Note:** Urgency time ke saath badalti hai, isliye aaj ki urgency wala heap kal galat ho jaayega.

## Hal tak pahuncho

### Example 1: do tapakte nal

Nal A minute 2 par urgency 1 se likha gaya, nal B minute 9 par urgency 5 se. Minute 10 par A 9 par aur B 6 par hai. Minute 50 par A 49 aur B 46 par hai. Farak hamesha 3 rehta hai, kyunki A ki key -1 aur B ki -4 hai.

**Kyun ye example?** Naya nal unchi urgency se shuru hua, phir bhi peeche hai. Isse dikhta hai ki sirf shuruaati urgency kram nahi batati.

### Brute force

Saari baaki complaints ek list me rakho, har visit par har urgency nikaalo aur best lo. 20000 complaints aur 20000 visits par ye 400 million steps hain.

### Optimal

Badhne wali complaint ki urgency ko `(u - t) + now` likho. `now` wala hissa sab me same hai, to `u - t` unka kram hamesha ke liye tay karta hai. Inhe ek max heap me rakho, aur ruki hui complaints ko `u` se doosre heap me. Visit par dono tops lo, badhne wali key me `now` jodo, aur bada wala pop karo. Barabari par chhota number pop karo.

## Code likho

Input padho, `attend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-complaint-register-most-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `u - t` ko seedha ruki hui urgency se milana. Wo key sirf apne heap ke andar kaam ki hai.

**Jab bahut si priorities ek hi speed se badhti hain, to jo nahi badalta use store karo aur dekhte waqt time jodo.**
