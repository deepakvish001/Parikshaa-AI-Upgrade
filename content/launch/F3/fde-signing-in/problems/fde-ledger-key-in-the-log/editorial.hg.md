## Samasya

**Key ko link ki query se nikaal kar `Authorization` header mein daalo.**

```text
Input
2
{"url": "https://ledger.example/v1/vouchers?page=2&api_key=blue7&city=Pune", "headers": {"Accept": "application/json"}}
{"url": "https://ledger.example/v1/clients?API_KEY=drawer7", "headers": {}}

Output
{"headers": {"Accept": "application/json", "Authorization": "Bearer blue7"}, "url": "https://ledger.example/v1/vouchers?page=2&city=Pune"}
{"headers": {"Authorization": "Bearer drawer7"}, "url": "https://ledger.example/v1/clients"}
```

Case 1 mein field `api_key=blue7` link se nikalta hai aur `Bearer blue7` ban jaata hai. Case 2 mein wahi akela field tha, isliye `?` bhi jaata hai.

## Samasya samjho

- `url` mein query ho hi na, ye bhi ho sakta hai.
- `note=` aur `flag` bhi field hain, chahe unmein kuch na ho.
- `headers` mein pehle se sign in ho sakta hai, kaise bhi bade-chhote letters mein.

> **Note:** Is badlaav ke baad bhi purani key badalni padegi, kyunki wo purane logs mein hai. Wo isi chapter mein aage aata hai.

## Hal tak pahuncho

### Example 1: milte-julte naam wala link

`?api_key_date=5&api_key=k%2F1` mein do tukde hain. Pehle ka naam alag hai, wo rehta hai. Doosra key hai; `%2F` yaani `/`, isliye header `Bearer k/1` hai aur link `?api_key_date=5` par khatam hota hai.

**Kyun ye example?** Ye dikhata hai ki poora naam milaya jaata hai, sirf shuruaat nahi.

### Brute force

Poore link mein aisa pattern dhoondho jo naam se pehle `?` ya `&` maange, use kaato aur jod theek karo. Chalta hai, par pehle, beech ke aur aakhri field ka alag dhyaan rakhna padta hai.

### Optimal

Query ko har `&` par kaato. Tukda key tab hai jab uska naam, chhote letters mein, theek `api_key` ho. Baaki saare tukde bina chhede ek list mein jaate hain, aur unhe jodne se nayi query banti hai. Koi jod theek nahi karna padta.

## Code likho

Input padho, `clean_request` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Query ko library se padh kar dobara likhna. Link dekhne mein wahi lagta hai, par `note=` gayab ho jaata hai aur `%20` ka `+` ban jaata hai.

**Jo hatana hai wahi hatao, baaki har letter ko chhodo.**
