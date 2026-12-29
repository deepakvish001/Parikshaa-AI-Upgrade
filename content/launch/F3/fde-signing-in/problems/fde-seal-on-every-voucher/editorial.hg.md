## Samasya

**Request ko aisi mohar ke saath bhejo jo method, path, time aur body par lagi ho.**

```text
Input
1
{"time": 1798515060, "tick": 0, "key_id": "K7", "secret": "kept-in-the-drawer", "request": {"method": "get", "path": "/v1/vouchers", "record": null}}

Output
{"body": "", "headers": {"X-Key": "K7", "X-Seal": "6ee440abaa6061f2c18cfe2d835a75e943872b4e9fe104d7e26937d37a4ac68a", "X-Time": "1798515060"}, "method": "GET", "path": "/v1/vouchers", "returned": true}
```

Bina body wali request par bhi mohar lagti hai, kyunki method, path aur time bhi zaroori hain. Jiske paas secret hai use `X-Seal` ke wahi 64 letters milte hain, aur bina secret ke kisi ko nahi.

## Samasya samjho

- `path` ke saath uski query aati hai, isliye mohar query par bhi hai.
- `record` `None` ho sakta hai aur `{}` bhi; ye do alag requests hain.
- `wire.send` bytes maangta hai, kyunki mohar bytes par lagti hai, dict par nahi.

> **Note:** Time mohar mein isliye hai ki aaj pakdi gayi request agle hafte dobara na bheji ja sake. Dairy purani requests mana kar deti hai.

## Hal tak pahuncho

### Example 1: `Nāgpur` naam wali party ka voucher

Sirf `json.dumps` se mohar lagayi, to text mein `N\u0101gpur` aur spaces hain. Phir web library `Nāgpur` bina spaces ke bhejti hai. Matlab dono ka ek hai, par dairy wahi hash karti hai jo pahuncha, aur mohar alag nikalti hai.

**Kyun ye example?** Seedhe numbers wale har test mein, spaces mil jaayein to, ye chalta hai, aur pehle asli naam par fail hota hai.

### Brute force

JSON haath se likho aur padded key ke saath do hash se HMAC banao. Isse dikhta hai ki library kya karti hai, par ise asli kaam mein nahi lagate.

### Optimal

Bytes ek baar banao aur ghadi ek baar padho. Inhi bytes ka hash lo, chaar lines jodo, HMAC nikalo, aur theek yahi bytes `wire.send` ko do.

## Code likho

Input padho, `send_signed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Apne text par mohar lagakar bhejne wali library ko dict de dena. JSON likhne wale do program har space par shayad hi sehmat hote hain.

**Mohar bytes par lagao, aur wahi bytes bhejo.**
