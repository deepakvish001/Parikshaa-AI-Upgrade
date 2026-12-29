## Samasya

**Faisla tabhi save karo jab uske peeche ki baatein ab bhi sach hon.**

```text
Input
1
{"order": "R-90", "record": {"version": 3, "fields": {"floor": 1, "lift": "yes", "phone": "ends 41"}}, "seen": {"floor": 1}, "change": {"helpers": 2}, "edits": [{"after": 1, "set": {"phone": "ends 77"}}]}

Output
{"answer": {"now": {}, "result": "saved"}, "fields": {"floor": 1, "helpers": 2, "lift": "yes", "phone": "ends 77"}, "gets": 2, "saves": [3, 4]}
```

Sirf phone naya hai, isliye faisla ab bhi theek hai, aur doosra save chal jaata hai. Sample 2 mein agent manzil ke baare mein kuch nahi likhta, par uske do helper usi par tike hain.

## Samasya samjho

- `seen` wo hai jo faisle mein laga, `change` wo hai jo likhna hai. Dono chahiye.
- Dekhne aur save karne ke beech ka chhota gap version band karta hai.
- "Pehle se hai" bhi success hai. Har restart ke baad aisa hota hai.

> **Note:** `look again` wala jawab nayi values ke saath model ke paas wapas jaata hai. Ye agent ka ek aam turn hai, koi failure nahi.

## Hal tak pahuncho

### Example 1: pickup ko doosre din par le jaana

Seen mein slot Tuesday hai, version 5. Pehli baar dekhne par Tuesday milta hai, par save mana hota hai. Doosri baar version 6 mein slot Friday hai: Friday ke saath `look again` return karo. Doosra save nahi.

**Kyun ye example?** Sirf inkaar se ye pata nahi chalta ki kya badla. Wo naye look se hi pata chalta hai.

### Brute force

Har edit ke baad ka record likh lo aur kaagaz par tay karo ki ant kahan hai. Iske liye saare edits pehle se chahiye, jo kaam par kisi ke paas nahi hote.

### Optimal

Zyada se zyada teen baar wahi chaar kadam: get, already, compare, save. Har baar sab kuch sabse naye record se dekha jaata hai. `False` ka matlab sirf "ek baar aur" hai, aur teesre ke baad caller ko `busy` milta hai.

## Code likho

Input padho, `save_change` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) per look hai aur extra space O(f) hai.

Aam galti: Inkaar ke baad naya version laana aur bina compare kiye dobara save karna. Tab version sahi hai, aur faisla ab bhi chauthi manzil ka hai.

**Sirf wo mat milao jo likh rahe ho, wo milao jis par bharosa kiya tha.**
