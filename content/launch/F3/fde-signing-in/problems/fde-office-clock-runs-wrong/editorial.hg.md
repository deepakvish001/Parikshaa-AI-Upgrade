## Samasya

**Service ke pehle ke jawabon ke `Date` se uska abhi ka time nikalo.**

```text
Input
1
{"now": 1798514700500, "replies": [{"sent": 1798514580000, "back": 1798514580200, "headers": {"Date": "Tue, 29 Dec 2026 03:30:00 GMT"}}]}

Output
1798515120
```

Call ka beech uske jaane ke 100 milliseconds baad tha. Us waqt service lagbhag saat minute aage thi, aur ab bhi hai.

## Samasya samjho

- `sent`, `back` aur `now` sab usi galat ghadi ke hain. Isse nuksaan nahi, kyunki sirf farak kaam aata hai.
- `Date` mein poore seconds hote hain, isliye result ek second galat ho sakta hai. Service paanch minute tak chhod deti hai.
- Chhota raasta lambe raaste se zyada sahi time batata hai.

> **Note:** Customer ko bhi batao. Galat ghadi unke logs aur backup bhi bigaadti hai.

## Hal tak pahuncho

### Example 1: call jo 1000 par gayi aur 5000 par wapas aayi

`Date` second 90 kehta hai. Beech 3000 hai, isliye service 90000 − 3000 = 87000 aage hai. Jab PC 10000 dikhata hai, service par 97000 hai, yaani second 97.

**Kyun ye example?** Beech ki jagah `back` lete to 95 milta, do second kam.

### Brute force

Sabse naye jawab se peeche chalo, har date haath se padho, paanch kaam ke milte hi ruko aur unhe sort karo. Jawab wahi hai, par date ke liye bahut zyada code.

### Optimal

Ek ke baad ek teen chhote steps: jis par bharosa nahi use hatao, aakhri paanch rakho, sabse chhota raasta lo. Phir ek farak `now` mein jodo. Barabari ke liye sabse naye ko pehle dekho.

## Code likho

Input padho, `signing_time` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case hai aur extra space O(r) hai.

Aam galti: Aakhri jawab lena kyunki wo sabse taaza hai. Agar wo store se aaya ya bees second raaste mein raha, to wahi sabse kharaab gawaah hai.

**Achha gawaah taaza, seedha aur tez hota hai.**
