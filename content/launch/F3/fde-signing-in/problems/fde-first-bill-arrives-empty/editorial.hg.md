## Samasya

**Bill bhejna aise theek karo ki band token ki keemat ek naya sign in aur ek poora repeat ho.**

```text
Input
1
{"bills": [{"text": "Lotus Tea: Rs 480", "status": 201, "drop": false}, {"text": "Meera Stores: Rs 90", "status": 422, "drop": false}], "renewals": ["ok"]}

Output
{"ledger": ["Lotus Tea: Rs 480"], "posts": 2, "renewals": 0, "statuses": [201, 422]}
```

Sample 1 mein kuch galat nahi hota: do post, koi sign in nahi. Purana code bhi ise paas karta hai. Isi liye din mein galti kisi ko nahi dikhi.

## Samasya samjho

- `posts` aur `renewals` print hote hain, isliye zyada karna bhi galti hai.
- `ledger` dikhata hai ki service ne asal mein kya padha.
- Har bill naya mauka hai: agla bill phir se sign in kar sakta hai.

> **Note:** File, upload aur stream sab isi reader ki tarah hain: unhe yaad rehta hai ki kahan tak padhe gaye.

## Hal tak pahuncho

### Example 1: band token aur bill `abc`

Pehla post `abc` padhta hai aur `401` paata hai. Reader ab ant par khada hai. Wahi reader post karne se khaali text jaata hai, aur naye token ke saath service khushi se `201` deti hai.

**Kyun ye example?** Ye dikhata hai ki ledger mein khaali bill kyun hai, aur koi error kyun nahi dikha.

### Brute force

Sab kuch list se kaagaz par tay karo: token achha hai ya nahi, ek post ya do. Ginti mil jaati hai, par asli program ko list pata nahi hoti.

### Optimal

Ek baar post karo. Sirf `401` aage le jaata hai: `renew()` call karo, aur usne token diya ho tabhi bill naye sire se kholkar post karo. Koi loop nahi hai, isliye ek bill par ek se zyada sign in ho hi nahi sakta.

## Code likho

Input padho, `send_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b) per case hai aur extra space O(1) hai.

Aam galti: Sirf reader theek karna. `while` reh jaata hai, aur jis din client permission wapas leta hai, program raat bhar sign in karta hai.

**Ek baar dohrao, aur poora dohrao.**
