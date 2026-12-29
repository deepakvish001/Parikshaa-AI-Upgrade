## Samasya

**Ek order par ek waqt mein ek hi agent kaam kare, aur jo bahut der se laute use roko.**

```text
Input
2
{"lasts": 5, "events": [["take", "R-88", "delivery", 0], ["take", "R-88", "pickup", 2], ["save", "R-88", 1, 4], ["leave", "R-88", 1], ["take", "R-88", "pickup", 4], ["save", "R-88", 2, 5]]}
{"lasts": 5, "events": [["save", "R-90", 1, 0]]}

Output
[1, null, true, 2, true]
[false]
```

Case 1 mein pehla agent order wapas karta hai, isliye number 2 turant mil jaata hai. Sample 2 mein number 1 ka save minute 9 par aata hai, jabki number 2 minute 5 par diya ja chuka tha. Wo purana plan nahi likha jaana chahiye.

## Samasya samjho

- End ye pakka karta hai ki band pada agent order ko hamesha ke liye na roke.
- Number ye pakka karta hai ki soya hua agent jaagkar nuksaan na kare.
- `leave` bhi isi wajah se number saath laata hai.

> **Note:** Ye check us system mein hona chahiye jiske paas order hai. Jo agent sirf khud se poochta hai "mera claim theek hai?", wo poochne ke theek baad so sakta hai.

## Hal tak pahuncho

### Example 1: 6 minute ka claim aur 8 minute sochne wala model

0 par liya, 6 par khatam. Koi aur nahi maangta. 8 par save chalta hai, aur claim 14 tak hai. 13 par maangne wale pickup agent ko kuch nahi milta, aur 14 par number 2 milta hai.

**Kyun ye example?** Der hona aur nuksaan hona do alag baatein hain.

### Brute force

History rakho aur aakhri claim ke liye use peeche se dekho. Ye sahi hai, par har event ke saath slow hota jaata hai.

### Optimal

Har order ka ek record rakho: number, agent, end, left. `take` time ko end se milata hai aur claim khatam hone par naya number deta hai. `save` aur `leave` number milate hain. `take` aur `save` chal jaayein to end aage badhta hai.

## Code likho

Ek `Claims` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(orders) hai.

Aam galti: Sirf time par bharosa karna. Do machines ki ghadi kabhi poori ek jaisi nahi hoti, aur check aur write ke beech kai minute nikal sakte hain.

**Time batata hai kaun le sakta hai, number batata hai kaun ab bhi likh sakta hai.**
