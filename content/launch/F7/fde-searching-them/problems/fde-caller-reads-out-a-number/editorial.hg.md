## Samasya

**Numbers ko har likhawat mein padho, aur sirf wahi circulars dhoondho jinme exactly wahi numbers hain.**

```text
Input
2
{"question": "What does PEN 14 of 2026 say? I mean PEN/14/26.", "circulars": [{"number": "PEN/41/26", "text": "Forms for widows."}, {"number": "PEN/14/26", "text": "The pension is paid on the 5th."}, {"number": "RAT/3/26", "text": "Read this with PEN/14/26."}], "offices": ["PEN", "RAT"]}
{"question": "How do I get a ration card?", "circulars": [{"number": "RAT/3/26", "text": "New cards."}], "offices": ["PEN", "RAT"]}

Output
{"asked": ["PEN/14/26"], "mentions": ["RAT/3/26"], "own": ["PEN/14/26"], "unknown": []}
{"asked": [], "mentions": [], "own": [], "unknown": []}
```

Question mein ek number hai, PEN/14/26, jo ek circular ka apna hai. RAT/3/26 uska zikr karta hai. PEN/41/26 nahi dikhta.

## Samasya samjho

- Dono taraf, question aur circulars, ek hi helper se saaf karo.
- Poore saaf numbers milao, text ke tukde kabhi nahi.
- `unknown` se operator keh sakta hai, "ye hamare paas nahi hai".

> **Note:** Part numbers, tax numbers aur error codes ko bhi yahi dhyan chahiye. Asli system mein ye kadam words wali aur matlab wali search se pehle aata hai.

## Hal tak pahuncho

### Example 1: ek chitthi jisme `rd. 021-2025` likha hai

Short name `rd` RD banta hai, `. ` gap hai, `021` 21 banta hai, `-` gap hai, `2025` se 25 milta hai. Saaf number RD/21/25 hai. RD/2/125 is roop mein ho hi nahi sakta: saal ke do digits hote hain.

**Kyun ye example?** Ye dikhata hai ki separators ka matlab hai; unhe badal sakte ho, phenk nahi sakte.

### Brute force

Har text ko letters aur digits ke tukdon mein kaato, aur lagataar teen tukde jaancho: ek office, chaar digits tak, ek saal, beech mein sirf separators.

### Optimal

Offices se ek pattern banao. Aage aur peeche ka check lambe words aur lambe numbers ko bahar rakhta hai. `int` zeros hatata hai, aakhri do digits saal hain. Phir har list poore numbers ke set ke saath ek pass hai.

## Code likho

Input padho, `by_number` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) per case, with L characters in all hai aur extra space O(L) hai.

Aam galti: Udaar banne ke liye saare separators hata dena. PEN/1/26 PEN126 ban jaata hai, aur wo PEN/12/61 ke andar bhi hai.

**Code padhne mein udaar raho, milane mein sakht.**
