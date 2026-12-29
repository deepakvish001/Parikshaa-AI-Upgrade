## Samasya

**Access log se har us insaan ka naam batao jisne patient ki reports dekhi, aur har us insaan ka jo roka gaya.**

```text
Input
1
{"patient": "LP-88", "since": "2026-11-01 00:00", "until": "2026-11-04 23:59", "reports": [{"id": "R501", "patient": "LP-88", "centre": "Hubli", "made": "2026-11-02 17:40"}, {"id": "R502", "patient": "LP-88", "centre": "Hubli", "made": "2026-11-03 09:00"}, {"id": "R503", "patient": "LP-12", "centre": "Hubli", "made": "2026-11-03 09:05"}], "events": [{"at": "2026-11-03 11:20", "staff": "meera", "act": "open", "report": "R502"}, {"at": "2026-11-02 18:00", "staff": "meera", "act": "print", "report": "R501"}, {"at": "2026-11-03 10:00", "staff": "zubin", "act": "open", "report": "R503"}, {"at": "2026-11-03 10:02", "staff": "zubin", "act": "open", "report": "R502", "refused": true}, {"at": "2026-11-05 08:00", "staff": "b.das", "act": "open", "report": "R502"}]}

Output
{"readers": [{"first": "2026-11-02 18:00", "last": "2026-11-03 11:20", "reports": ["R501", "R502"], "times": 2, "who": "meera"}], "refused": ["zubin"]}
```

Meera ke do events hain, do reports par. Zubin ka pehla event doosre patient ka hai; doosra roka gaya, isliye usne kuch nahi dekha par uska naam aata hai. 5 tareekh ka event poochhe gaye time ke bahar hai.

## Samasya samjho

- `times` events ginta hai, `reports` reports: ek search do dikha sakta hai.
- Export dinon mein likha hota hai, isliye usmein kaunsi reports thi ye nikalna padta hai.
- `by` asli insaan ka naam hai.

> **Note:** Ye jawab utna hi achha hai jitna log. Agar exports likhe hi nahi jaate, to malik ko imaandaari se yahi batana hai.

## Hal tak pahuncho

### Example 1: ek din mein do exports

R502 3 tareekh ko 09:00 par bani. 08:30 ka export, 1 se 3 tareekh ka, usmein ye nahi hai, jabki din theek hai. 21:00 ka export, 3 tareekh ka, usmein hai. Do events, ek mein R502 nahi.

**Kyun ye example?** File mein wo hota hai jo use banate waqt maujood tha, wo nahi jo un dinon mein aaj dikhta hai.

### Brute force

Har event aur us mein dikhi patient ki har report ke liye ek row banao, phir insaan ke hisaab se rows ikatthi karo. Niyam wahi hain; bas har insaan ke liye rows dobara padhi jaati hain.

### Optimal

Patient ki reports alag rakh lo. Ek chhota function kisi bhi event ko un reports ke set mein badalta hai jo usne dikhayi. Uske baad saare events ek jaise hain: khaali set chhodo, roka gaya event ek naam jodta hai, baaki insaan ki entry badalte hain.

## Code likho

Input padho, `who_read` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e · r) per case hai aur extra space O(r) hai.

Aam galti: Log mein sirf `open` dhoondhna. Search screen ki list mein naam aur result dikhte hain, aur export poora centre ghar le jaata hai.

**Har event se poochho ki usne kya dikhaya, aur kise.**
