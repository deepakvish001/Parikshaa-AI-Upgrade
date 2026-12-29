## Samasya

**Har job ki keemat service ki tarah nikalo, phir minutes ko kram se bharo.**

```text
Input
1
{"per_minute": 7, "jobs": [{"kind": "text", "text": "Your booth has moved to the school."}, {"kind": "voice", "seconds": 30}, {"kind": "status"}, {"kind": "text", "text": "Bring your voter card."}]}

Output
[[1, 1], [5, 1], [1, 1], [1, 2]]
```

Ek chhota text, 30 second ki call aur ek status, kul 7 units. Agla text minute 2 kholta hai.

## Samasya samjho

- Ek character jo plain nahi, apne text ke **saare** parts ka size badal deta hai.
- 160 akele text ka size hai; katte hi har part mein sirf 153 aate hain.
- Jo job poore minute se mehenga hai wo customer ko bataya jaata hai, hamesha ke liye intezaar nahi karta.

> **Note:** Word processor se paste hue tedhe quotes aur lambe dash bhi plain nahi hote. Bill dugna hone ki aam wajah wahi hain.

## Hal tak pahuncho

### Example 1: 310 plain characters ka notice

310, 160 se zyada hai, isliye 153 se katta hai: 153, 153 aur 4. Yaani 3 units. Wahi notice ek `₹` ke saath 67 se katta hai aur 5 units leta hai.

**Kyun ye example?** 160 se divide karo to 2 aata hai, aur office ke plan mein yahi number tha.

### Brute force

Har text aur har call ke asli tukde karo aur gino. Ye galat nahi ho sakta, par har text phir se copy hota hai.

### Optimal

Parts ki ginti hai lambai divided by part ka size, upar round karke. Phir jobs par chalo, chalu minute aur uske lage units ke saath. Pehle minute se mehenga job alag karo, phir units na aayein to naya minute kholo.

## Code likho

Input padho, `plan_minutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) per case hai aur extra space O(1) besides the answer hai.

Aam galti: Job ja bhi sakta hai ya nahi, ye poochne se pehle agla minute kholna. Kuch bheja nahi, phir bhi minute ke khaali units gaye.

**Calls ginne se pehle price list padho.**
