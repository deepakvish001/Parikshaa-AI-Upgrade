## Samasya

**Poocho, check karo, aur model ke apne jawab aur errors ke saath dobara poocho, zyada se zyada `max_tries` baar.**

```text
Input
1
{"message": "Hotel in Goa from 14 March for two", "max_tries": 3, "first": "{\"kind\": \"hotel\", \"city\": \"Goa\", \"travellers\": \"two\", \"date\": \"2027-03-14\"}", "fixes": {"travellers": [2]}}

Output
{"answer": {"errors": [], "request": {"city": "Goa", "date": "2027-03-14", "kind": "hotel", "travellers": 2}}, "told": [[], ["travellers: must be a whole number from 1 to 9"]]}
```

Ek field galat hai, ek line uska naam leti hai, aur doosri reply achhi hai. Pehli call ka `told` khaali hai kyunki tab tak kuch galat nahi tha.

## Samasya samjho

- Error ek line hai jo tumhare liye bhi hai aur model ke liye bhi: field aur niyam.
- Pehli call bhi ek try hai.
- Request ka `None` hona saaf kehta hai ki ab insaan dekhe.

> **Note:** Errors aise likho jaise naye saathi ko likhte. "Invalid input" se kisi ko madad nahi milti; "must be a whole number from 1 to 9" se milti hai.

## Hal tak pahuncho

### Example 1: teen calls wali baatcheet

Pehli reply `Sure!` hai. Error: must be one JSON object. Doosri reply object hai jisme 12 travellers hain. Error: 1 to 9. Teesri call doosri reply aur sirf yahi error bhejti hai, `Sure!` nahi. Teesri reply mein 9 travellers hain aur wo return hoti hai.

**Kyun ye example?** Isme dono tarah ki errors hain, aur dikhta hai ki teesri call mein kya chhoda gaya.

### Brute force

Pehle limit tak ki saari replies nikalo, phir pehli achhi dhoondho. Yahan jawab sahi aata hai, par asal mein un sab calls mein time aur paisa lagta hai.

### Optimal

`max_tries` chakkar wala ek loop. Har galat reply ko errors ki list banao, us reply ko bhi jo padhi nahi jaati, taaki ek hi raasta rahe. Errors nahi: return. Warna customer ke text, pichhli reply aur errors se teen messages banao.

## Code likho

Input padho, `get_request` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · s) per case hai aur extra space O(s) hai.

Aam galti: Sirf `json.loads` ki error pakadna. Reply `null` aaram se padhi jaati hai, aur phir check aadhi raat ko us par toot jaata hai.

**Doosri koshish ka daam tabhi vasool hai jab wo pehli se zyada jaanti ho.**
