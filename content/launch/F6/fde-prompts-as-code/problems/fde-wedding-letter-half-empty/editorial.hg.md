## Samasya

**Prompt ki naam wali jagahein bharo, ya batao kaunsi bhari nahi ja sakti.**

```text
Input
2
{"template": "Write to {guest_name} about the {event} on {date}.", "values": {"guest_name": "Meenakshi Iyer", "event": "sangeet", "date": "12 February", "hall": "Lotus Lawn"}}
{"template": "Write to {guest_name}: the hall is booked for {date}. Repeat {date} once.", "values": {"guest_name": "Harpreet Gill", "date": null}}

Output
{"missing": [], "text": "Write to Meenakshi Iyer about the sangeet on 12 February."}
{"missing": ["date"], "text": null}
```

Case 1 mein teeno jagahon ki value hai. Case 2 mein date hai par khaali, isliye kuch bhejna mana hai.

## Samasya samjho

- Jagah ke brackets ke beech sirf chhote letters aur `_` hote hain.
- `0` value hai; `None` aur sirf spaces wala text value nahi.
- Naam template ke kram mein aate hain, booking ke kram mein nahi.

> **Note:** Aage kya karna hai, ye bulane wala program tay karta hai. Aksar chitthi office ki list mein ruki rehti hai.

## Hal tak pahuncho

### Example 1: ek chitthi jisme chaunkane wali baat hai

Template hai `Dear {guest_name}, {event}`, aur parivaar ne apna naam `{event}` likha. Ek hi pass mein pehli jagah `{event}` banti hai aur doosri `reception`. Agar ek ek naam karke bharoge, to parivaar ka text bhi bhar jaata hai aur chitthi mein `Dear reception` aata hai.

**Kyun ye example?** Ye dikhata hai ki bahar ka text kabhi tumhare template ka hissa samajh kar nahi padhna chahiye.

### Brute force

Characters par chalo aur output haath se jodo. Jawab sahi hai, par jagah ko padhna khud likhna padta hai.

### Optimal

Ek pattern se jagahein dhoondho. Un par ek baar chalo aur jis naam ki value nahi, use likh lo. List khaali ho to template par ek hi pass mein saari jagahein bharo, taaki value dobara na padhi jaaye. Kaam text ki lambai ke saath badhta hai.

## Code likho

Input padho, `fill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: `if not value` likhna. Ye 0 ke advance ko missing maan leta hai aur ek achhi chitthi rok deta hai.

**Khaali jagah wala prompt tumhare program mein hi rukna chahiye, kyunki model nahi rukega.**
