## Samasya

**Har complaint ke liye batao ki do versions ke beech uske saath kya hua.**

```text
Input
1
{"truth": {"C-7": "late", "C-12": "cold", "C-31": "missing", "C-40": "spilt", "C-55": "late"}, "old": [{"id": "C-7", "kind": "late"}, {"id": "C-12", "kind": "late"}, {"id": "C-31", "kind": "missing"}, {"id": "C-40", "kind": "cold"}, {"id": "C-55", "kind": "late"}], "new": [{"id": "C-40", "kind": "late"}, {"id": "C-31", "kind": "late"}, {"id": "C-12", "kind": "cold"}, {"id": "C-7", "kind": "late"}, {"id": "C-55", "kind": "late"}]}

Output
{"both_right": 2, "both_wrong": 1, "broken": ["C-31"], "left_out": 0, "mended": ["C-12"]}
```

Dono sheets mein teen jawab sahi hain, par C-12 sudhri aur C-31 bigdi, isliye barabar total do badlaav chhupa leta hai.

## Samasya samjho

- Sheets ka apna apna order hai, isliye sirf ID unhe jodti hai.
- `None` ek jawab hai jo galat hai; line ka na hona koi jawab hi nahi.
- Complaint ki baad wali line wahi hai jis par sorter ruka tha.

> **Note:** Customer ke saath pehle bigdi hui list padho. Kharab khaane ki teen bigdi complaints, deri ki das sudhri complaints se bhaari hain.

## Hal tak pahuncho

### Example 1: ek chhoti shaam

Truth mein C-1 late aur C-2 cold hai. Old kehta hai cold, cold. New kehta hai late, aur C-2 ki line nahi hai. C-1 galat thi aur ab sahi hai, isliye sudhri. C-2 compare nahi ho sakti, isliye `left_out` 1 hai.

**Kyun ye example?** Ye dikhata hai ki adhoora run kharab version jaisa nahi dikhna chahiye.

### Brute force

Har complaint ke liye dono sheets ko ant se dhoondo. Ye sahi hai, par 300 complaints aur 400 lines par ek report ke liye 240,000 tak lines padhta hai.

### Optimal

Har sheet ki ek dict banao; wahi key dobara likhne se baad wali line rehti hai. Phir `truth` ki sorted IDs par chalo. Jo kisi sheet mein nahi hain unhe gino, aur baaki ko do haan-ya-na sawaalon se chaar groups mein daalo.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c log c + s) per case hai aur extra space O(c + s) hai.

Aam galti: Sheets ko `zip` se line by line jodna. Doosra run alag order mein khatam hua, isliye alag complaints ke jawab compare ho jaate hain.

**Total batata hai kitne, pairs batate hain kaunse.**
