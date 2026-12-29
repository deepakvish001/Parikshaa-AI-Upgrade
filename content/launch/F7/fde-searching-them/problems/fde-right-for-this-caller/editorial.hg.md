## Samasya

**Mili hui rows mein se wo rakho jo aaj is caller par lagu hain, aur har order ko ek baar sabse achhi language mein dikhao.**

```text
Input
2
{"rows": [{"id": "PEN/2-hi", "order": "PEN/2", "scheme": "pension", "lang": "hi", "districts": [], "start": "2025-04-01", "end": "2026-03-31", "score": 90}, {"id": "WCD/9-en", "order": "WCD/9", "scheme": "cycle", "lang": "en", "districts": [], "start": "2026-04-01", "end": null, "score": 88}, {"id": "PEN/14-en", "order": "PEN/14", "scheme": "pension", "lang": "en", "districts": [], "start": "2026-04-01", "end": null, "score": 80}, {"id": "PEN/14-hi", "order": "PEN/14", "scheme": "pension", "lang": "hi", "districts": [], "start": "2026-04-01", "end": null, "score": 71}], "caller": {"scheme": "pension", "district": "Nadipur", "day": "2026-07-10", "lang": "hi"}, "k": 4}
{"rows": [{"id": "RD/5-en", "order": "RD/5", "scheme": "pond", "lang": "en", "districts": ["Belwadi"], "start": "2026-04-01", "end": null, "score": 60}], "caller": {"scheme": "pond", "district": null, "day": "2026-07-10", "lang": "en"}, "k": 3}

Output
["PEN/14-hi"]
[]
```

Chaar rows mein se ek purani hai aur ek doosri scheme ki. Baaki do ek hi order hain, isliye ek line dikhti hai, Hindi wali.

## Samasya samjho

- `null` ke yahan teen matlab hain: koi bhi scheme, local niyam nahi, aakhri din nahi.
- Language ek ichchha hai, filter nahi: English text kuch na hone se behtar hai.
- English copy ka match Hindi copy ke liye bhi gawahi hai.

> **Note:** Zyadatar vector stores aise filters search ke andar hi le lete hain. Agar filter baad mein apne code mein karo, to store se zaroorat se bahut zyada rows maango.

## Hal tak pahuncho

### Example 1: 1 April ko ek Marathi caller

`k` 1 hai. Order RD/4 ki rows mr 30 aur en 75 hain, dono allowed. Order RD/6 ki row mr 50 hai. Best scores 75 aur 50 hain, isliye RD/4 jeetta hai, aur uski mr row dikhti hai, jabki uska apna 30, 50 se kam hai.

**Kyun ye example?** Ye dikhata hai ki order chunna aur uska text chunna do alag sawaal hain.

### Brute force

Scores se neeche chalo; har naye allowed order ke liye dikhane wala text saari rows mein phir dhoondho. Sahi hai, par wahi check kai baar hota hai.

### Optimal

Ek pass allowed rows rakhta hai, order se group karke. Har group ka maximum score aur sabse achhi language wali row lo. Score aur order se sort karo, phir `k` par kaato.

## Code likho

Input padho, `for_caller` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Search se paanch rows maangna aur phir galat wali hatana. Bahut districts wale state mein un paanch mein se zyadatar kisi aur ki hoti hain.

**Filter, group, rank, cut: isi kram mein.**
