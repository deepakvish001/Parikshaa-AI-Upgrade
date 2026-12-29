## Samasya

**Poori requests ka log rakho: jo fail hui, jinmein warning thi ya jo slow thi wo saari, aur baaki ka ek hissa.**

```text
Input
1
{"percent": 0, "slow_ms": 3000, "lines": [{"n": 1, "id": "rq-1", "level": "info", "event": "book"}, {"n": 2, "id": "rq-2", "level": "info", "event": "book"}, {"n": 3, "id": "rq-1", "level": "error", "event": "machine"}, {"n": 4, "id": "rq-2", "level": "info", "event": "end", "ms": 210}, {"n": 5, "id": "rq-3", "level": "debug", "event": "query"}, {"n": 6, "id": "rq-1", "level": "info", "event": "end", "ms": 90}, {"n": 7, "id": "rq-3", "level": "info", "event": "end", "ms": 3000}]}

Output
{"close": [], "written": [[3, [1, 3]], [6, [6]], [7, [7]]]}
```

Error line 1 aur 3 ko ek saath likhta hai, `rq-2` bina nishaan gaayab ho jaati hai, aur `rq-3` apne 3000 ms ki wajah se rakhi jaati hai.

## Samasya samjho

- `written` ye bhi dikhata hai ki line kab tumhare haath se nikli, sirf ye nahi ki kaunsi.
- `debug` lines sirf failures aur adhoori requests ke liye rakhi jaati hain.
- Bina ID wali line kabhi roki nahi jaati.

> **Note:** Lines rokne mein memory lagti hai. Asli keeper ye limit bhi rakhta hai ki kitni roke, aur bahut badi ho gayi request ko likh deta hai.

## Hal tak pahuncho

### Example 1: ek request jo dobara try hoti hai

`rq-9` ek `debug` line bhejti hai, ek `error`, aur apna `end`: teeno likhi jaati hain. Phir `rq-9` dobara aati hai, `info` aur `end`, sab theek. Percent 0 par doosri chhod di jaati hai, kyunki pehli ki failure usi ke saath khatam hui.

**Kyun ye example?** ID wahi hai, par state ek request ki hai, ek ID ki nahi.

### Brute force

Baad mein poora log padho aur use requests mein kaato. Niyam aasaani se dikhte hain, par tab tak store har line ke paise le chuka hota hai.

### Optimal

Ruki hui lines ki dictionary aur fail hui IDs ka set rakho. Har nayi line kuch sawaalon ka jawab ek tay kram mein deti hai: ID nahi, pehle se fail, abhi error, abhi end. Jo khatam ho wo dono se hat jaata hai. Har line ek baar rukti hai aur ek baar nikalti hai.

## Code likho

Ek `Keeper` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case, and O(h log h) for closing with h lines held hai aur extra space O(h) hai.

Aam galti: `debug` lines ko darwaaze par hi chhod dena. Do line baad aane wale error ko sirf wahi samjhati hain.

**Faisla poori request ke liye karo, jab uski kahaani khatam ho.**
