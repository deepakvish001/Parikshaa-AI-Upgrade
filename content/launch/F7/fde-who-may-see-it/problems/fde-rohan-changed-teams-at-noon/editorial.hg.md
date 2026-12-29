## Samasya

**Tay karo ki search aur purani chat mein se kya is person ke liye ab bhi model ko ja sakta hai.**

```text
Input
1
{"chat": {"person": "kavita", "login_groups": ["@tax"], "turns": [{"n": 1, "sources": ["F-3"]}, {"n": 2, "sources": []}, {"n": 3, "sources": ["F-3", "F-8"]}]}, "now": "2026-03-02T15:40", "members": [{"person": "kavita", "group": "@tax", "from": "2025-06-01T09:00", "to": null}, {"person": "kavita", "group": "@appeals", "from": "2025-06-01T09:00", "to": "2026-02-27T18:00"}, {"person": "rohan", "group": "@appeals", "from": "2025-06-01T09:00", "to": null}], "files": {"F-3": ["@tax"], "F-8": ["@appeals"], "F-9": ["@appeals", "kavita"]}, "found": ["F-8", "F-9", "F-3"]}

Output
{"files": ["F-9", "F-3"], "history": [1, 2]}
```

Appeals team ki Kavita wali row 27 February ko khatam hui. `F-8` ab uske liye band hai, isliye nahi jaati, aur turn 3, jisne use kiya tha, history ko khatam karta hai. `F-9` uske apne naam se khuli hai.

## Samasya samjho

- `login_groups` batata hai ki pehle kya tha, ye nahi ki ab kya hai.
- `to` group ke bahar ka pehla pal hai.
- Model ne jo ek baar likha, wo apne sources ki copy hai.

> **Note:** Person purane jawab padh chuka hai, aur ye koi wapas nahi le sakta. Baat ye hai ki helper unhe aage batata aur samjhata na rahe.

## Hal tak pahuncho

### Example 1: ek nurse jo shift ke beech mein ward badalti hai

Ward A ki uski row `14:00` par khatam hoti hai, ward B ki `14:00` par shuru. `13:59` par use sirf A dikhta hai, `14:00` par sirf B. Jis chat ka turn 1 B se aur turn 2 A se hai, usme `14:00` par sirf turn 1 bachta hai.

**Kyun ye example?** Ek minute dono lists badal deta hai, aur koi pal dono wards ka nahi hota.

### Brute force

Har turn ke har source ke liye staff list dobara dekho, aur history ki har lambai aazma kar sabse lambi saaf wali lo. Jawab sahi hai, par wahi rows sainkdon baar padhi jaati hain.

### Optimal

Staff list par ek baar chalo aur wo groups jodo jinki row `now` ko dhakti hai, saath mein person ka apna naam. File tab khuli hai jab uske readers is set se koi naam baantte hain. `found` ko isse chhaanto, aur turns par tab tak chalo jab tak pehla band source na mile.

## Code likho

Input padho, `context` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(members + readers of the files looked at) per case hai aur extra space O(groups of the person) hai.

Aam galti: Sirf band turns hataana aur baad wale rakhna. "Aur unhone us par kya kaha?" ka jawab bhole sources dikhata hai aur phir bhi offer bata deta hai.

**Rights sawaal ke pal ke hote hain, nayi files ke liye bhi aur purane shabdon ke liye bhi.**
