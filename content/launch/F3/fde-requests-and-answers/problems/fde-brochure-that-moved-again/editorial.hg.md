## Samasya

**"Wahan jao" wale jawabon ke peeche file tak pahuncho, time par ruk jao, aur key sirf usi host ko dikhao jiski wo hai.**

```text
Input
1
{"url": "https://sales.builder.example/b/green.pdf", "limit": 5, "pages": {"https://sales.builder.example/b/green.pdf": {"status": 301, "location": "/files/green.pdf"}, "https://sales.builder.example/files/green.pdf": {"status": 200}}}

Output
{"calls": [["https://sales.builder.example/b/green.pdf", true], ["https://sales.builder.example/files/green.pdf", true]], "result": "done", "status": 200, "url": "https://sales.builder.example/files/green.pdf"}
```

Ek redirect usi host ke doosre path par le jaata hai, aur doosri call par 200 milta hai.

## Samasya samjho

- `limit` redirects ginta hai, isliye `limit + 1` calls ho sakti hain.
- Relative location us address ki hoti hai jisne use bheja.
- Ek host ka `http` aur `https` do alag jagah hain, kyunki pehla raaste mein padha ja sakta hai.

> **Note:** Kai HTTP libraries ye sab karti hain, aur zyadatar doosre host par key hata deti hain. Apna likhne se pehle, aur bharosa karne se pehle, padho ki tumhari kya karti hai.

## Hal tak pahuncho

### Example 1: ek file jo ghar laut aati hai

Limit 2. Builder ka `/a` key ke saath call karo: 302, kiraye ke server ke `/x` par. Use bina key call karo: 302, wapas builder ke `/c` par. Wo naya hai aur ek redirect hua hai, isliye key ke saath call karo: 200, done.

**Kyun ye example?** Ye limit ko poora istemaal karta hai aur dikhata hai ki key address par nirbhar hai, pichhle safar par nahi.

### Brute force

Pehle poori chain likho aur baad mein kaato. Kaagaz par achha hai, par asli program limit ke baad bhi calls kar chuka hota.

### Optimal

Call kiye addresses ki list rakho. Har round mein key ka faisla karo, call karo, address jodo, phir dekho: aakhri status, location nahi, yahan aa chuke, limit khatam. List ki lambai minus ek hi follow kiye redirects ki ginti hai.

## Code likho

Input padho, `fetch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) calls for r redirects hai aur extra space O(r) hai.

Aam galti: Headers ko loop se pehle ek baar set karna. Tab raaste ke har host ko portal ki key milti hai, aur kisi ko pata nahi chalta, kyunki saare brochure aa jaate hain.

**Redirect unki ichchha hai, aadesh nahi: follow karne se pehle jaancho.**
