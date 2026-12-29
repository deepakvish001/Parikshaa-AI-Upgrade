## Samasya

**Cursors ke peeche chalo, har number ek baar rakho, aur teen mein se pehli wajah par ruko.**

```text
Input
2
{"most": 50, "pages": [{"at": null, "rows": [{"no": "T-4", "title": "Silk saree"}, {"no": "T-6", "title": "Cotton shawl"}], "next": "k2"}, {"at": "k2", "rows": [{"no": "T-6", "title": "Cotton shawl"}, {"no": "T-9", "title": "Woollen cap"}], "next": null}]}
{"most": 50, "pages": [{"at": null, "rows": [{"no": "T-1", "title": "Ikat dupatta"}], "next": "k5"}, {"at": "k5", "rows": [{"no": "T-2", "title": "Block print"}], "next": "k5"}]}

Output
{"calls": 2, "ended": "done", "nos": ["T-4", "T-6", "T-9"]}
{"calls": 2, "ended": "loop", "nos": ["T-1", "T-2"]}
```

Case 1 mein doosre page par `next` nahi hai, isliye export poora hua. Case 2 mein cursor `k5` apne hi page par wapas aata hai.

## Samasya samjho

- "Pehle bhej chuke" ka matlab kabhi bhi, sirf pichhli call mein nahi.
- Aakhri page ki rows rakhi jaati hain, rukne ki wajah kuch bhi ho.
- `None` ant hai; `0` ek cursor hai.

> **Note:** Asli kaam mein "loop" aur "limit" ko zor se batao. Jo export jaldi ruk kar chup rahe wo kabhi na rukne wale se bhi bura hai.

## Hal tak pahuncho

### Example 1: pehla page → `a` → `b` → `c` → `a`

Chaar calls hoti hain, `None`, `a`, `b` aur `c` ke saath. `c` wala page `a` deta hai, jo bheje hue cursors mein hai. Uski rows rakhi jaati hain, aur word `loop` hai.

**Kyun ye example?** Chakkar teen pages ka hai, isliye sirf ek cursor peeche dekhne se nahi milta.

### Brute force

Pages ki poori chain banao aur har kadam par ab tak ke saare pages mein dhoondho. Jawab sahi aata hai, par iske liye server ke andar ki baat pata honi chahiye.

### Optimal

Do set rakho, ek bheje hue cursors ka aur ek rakhe hue numbers ka. Har page ke baad nayi rows lo, phir teeno wajah diye hue kram mein dekho. Har jaanch set mein ek nazar hai.

## Code likho

Input padho, `safe_export` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case, r rows received hai aur extra space O(r) hai.

Aam galti: Jab page kuch naya na laaye tab ruk jaana. Dohraayi hui rows wala ya khaali page achhe export mein bhi aata hai, aur baaki catalogue kho jaata hai.

**Jo bheja hai use yaad rakho, aur bachaav ki ek aakhri line hamesha rakho.**
