## Samasya

**Hamari sheet ko vendor ke apne rules se utne hi paise dene hain jitne invoice mein hain.**

```text
Input
1
{"rows": [{"model": "small", "kind": "input", "tokens": 41250, "price": "0.0225"}, {"model": "small", "kind": "output", "tokens": 9310, "price": "0.125"}, {"model": "small", "kind": "input", "tokens": 41250, "price": "0.0225"}, {"model": "small", "kind": "output", "tokens": 9310, "price": "0.125"}, {"model": "small", "kind": "input", "tokens": 41250, "price": "0.0225"}], "tax": "18"}

Output
{"lines": [{"amount": "2.78", "kind": "input", "model": "small", "price": "0.0225", "tokens": 123750}, {"amount": "2.33", "kind": "output", "model": "small", "price": "0.125", "tokens": 18620}], "tax": "0.92", "total": "6.03"}
```

Input ka har ghanta 92.8125 paise ka hai. Program teen ghanton ko 93 karke 279 paata hai; asli jod 278.4375 hai, yaani 278.

## Samasya samjho

- Tokens poore numbers hain, isliye unhe pehle jodne se kuch nahi khota.
- Vendor har line par ek baar aur tax par ek baar round karta hai; hamari sheet ko bhi wahin round karna hai.
- Price text ki tarah aata hai, aur `Decimal` us text ko theek theek padhta hai.

> **Note:** Customer ki accounts team se ye teen baatein likhkar tay karo: ek line kisse banti hai, wo kahan round hoti hai, aur aadha kis taraf jaata hai.

## Hal tak pahuncho

### Example 1: aadhe paise ke do ghante

0.05 par 100 tokens ki do rows 0.5 paise ki hain. Ek ek karke round karo to 1 + 1 = 2 paise. Pehle jodo to 200 tokens aur theek 1 paisa.

**Kyun ye example?** Tokens wahi hain, fark sirf itna hai ki round kab kiya.

### Brute force

Har price ka point khiskao, taaki wo millionth hisson ka poora number bane, aur remainder ke saath divide karo. Isme `Decimal` nahi lagta, par har line ke liye saari rows dekhi jaati hain.

### Optimal

Model, kind aur price se tokens tak ka ek dict. Phir har line ke liye exact guna karo, ek baar half up round karo, aur round kiye amounts jodo. Us jod par tax nikalo aur ek baar round karo.

## Code likho

Input padho, `invoice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case hai aur extra space O(l) hai.

Aam galti: Sirf kadmon ka kram theek karna aur float par tike rehna. 1.005 float mein 1.005 se thoda kam store hota hai, isliye neeche round hota hai, aur sau mein ek invoice phir bhi ek paisa alag rehta hai.

**Exact jodo, ek baar round karo, aur wahin round karo jahan doosri taraf karti hai.**
