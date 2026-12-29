## Samasya

**Call ke wo IDs dhoondho jinka chat mein koi source nahi hai.**

```text
Input
1
{"history": [{"from": "guest", "text": "Please put the dinner on my room"}, {"from": "tool", "ok": true, "data": {"booking_id": "BK-1187", "guest": "Asha"}}], "args": {"booking_id": "BK-2043", "amount": 45000}}

Output
[{"field": "booking_id", "seen": ["BK-1187"], "value": "BK-2043"}]
```

Chat mein ek hi booking hai, `BK-1187`. Model ne `BK-2043` likha, isliye wo ID dekhe hue ID ke saath return hota hai.

## Samasya samjho

- "Dekha hua" "allowed" se kamzor baat hai. Ye guest us booking ko chhu sakta hai ya nahi, ye doosra check hai, tool ke andar.
- Field name zaroori hai: 204 ek hi din room, bill aur booking teeno ho sakta hai.
- Fail hua jawab sawaal ko dohraata hai. Use source maan lo to har andaaza doosri baar mein sahi ho jaata hai.

> **Note:** `seen` ki list inkaar ko raasta bana deti hai. Aksar sahi ID wahin tha aur model ne bas galat copy kiya tha.

## Hal tak pahuncho

### Example 1: ek guest jiski do bookings hain

Tool ne `BK-5` aur `BK-6` bookings di. Guest likhta hai "the second one". Model `BK-7` ke saath call karta hai. Kisi achhe jawab mein ye nahi hai aur guest ne bhi nahi likha, isliye ye `BK-5` aur `BK-6` ke saath return hota hai, aur model doosri le leta hai.

**Kyun ye example?** Galti aksar aise hi hoti hai: sahi ID ke paas, phir bhi kisi aur ki.

### Brute force

Har ID ke liye poori chat dobara dekho aur har jawab kholo. Ye sahi hai, par har argument ke liye wahi padhna dohraata hai.

### Optimal

Chat ek baar padho. Khud ko call karne wala helper achhe jawabon se har field name ke texts jodta hai. Guest ke texts chhote letters mein poore words mein kaate jaate hain. Phir har `_id` argument ko do lookup chahiye.

## Code likho

Input padho, `unseen_ids` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size of the chat + number of arguments) hai aur extra space O(size of the chat) hai.

Aam galti: Poori chat ko ek lambe text ki tarah likhkar usme ID dhoondhna. Tab `BK-204` `BK-2043` mein, fail hue jawabon mein aur model ki apni calls mein bhi mil jaata hai.

**Ye mat poocho ki ID hai ya nahi, ye poocho ki model ko kisne dikhaya.**
