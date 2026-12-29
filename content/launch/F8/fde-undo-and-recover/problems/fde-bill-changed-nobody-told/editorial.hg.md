## Samasya

**Har bill ek baar badlo aur har customer ko ek baar batao, aisi machine par jo har call ke baad ruk sakti hai.**

```text
Input
2
{"bills": {"R-88": 1500}, "changes": [{"id": "C-1", "order": "R-88", "add": 300, "what": "late fee", "phone": "ends 41"}], "stops": [], "busy": []}
{"bills": {"R-90": 700}, "changes": [], "stops": [], "busy": []}

Output
{"bills": {"R-88": 1800}, "extra": 0, "sms": {"ends 41": ["R-88: late fee 300, bill 1800"]}}
{"bills": {"R-90": 700}, "extra": 0, "sms": {}}
```

Case 1 mein koi stop nahi hai: ek write, ek send, ek nishaan. Sample 2 mein pehla stop late fee save hone ke theek baad aata hai. Uska text store mein bill ke paas hi hai, isliye agla run na fee dobara jodta hai na SMS bhoolta hai.

## Samasya samjho

- `write` ya to poora hota hai ya bilkul nahi. Yahan yahi ek pakka vaada hai, isliye jo saath ka hai sab usi mein daalo.
- Send write ke baad aata hai, aur nishaan send ke baad. Dono ke beech ruke to dobara send hota hai, jise key bekhatar bana deti hai.
- Text tabhi banta hai jab change hota hai.

> **Note:** Usi store mein messages ki aisi list ko outbox kehte hain. Kaam par bhejne ka kaam aksar ek doosra chhota program karta hai.

## Hal tak pahuncho

### Example 1: 100 ke bill par 50 ki fee, aur send ke baad stop

Write: bill 150 aur text. Send: pahunch gaya. Stop. Agle run ko text bina nishaan ke milta hai, wo usi key se bhejta hai, `True` sunta hai, aur nishaan lagata hai. Ek fee, ek SMS.

**Kyun ye example?** Ye gap band nahi ho sakta, sirf bekhatar banaya ja sakta hai.

### Brute force

Stops ke bina jawab ek simple jod aur texts ki list hai. Machine kuch bhi kare, ant mein customer ko yahi dikhna chahiye.

### Optimal

Pehla chakkar: jis change ka note nahi hai, uska naya bill aur taiyaar text wala note ek saath likho. Doosra chakkar: bina nishaan wale notes kram se bhejo aur har ek par nishaan lagao. Jo phone busy tha use is run mein chhod do.

## Code likho

Input padho, `run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per run hai aur extra space O(c) hai.

Aam galti: Do writes, pehle bill aur phir note. Desk par har test mein chalta hai, aur usi ek shaam fail hota hai jab machine dono ke beech rukti hai.

**Faisla aur record ek hi write mein, phir record se bhejo.**
