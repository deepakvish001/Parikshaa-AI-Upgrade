## Samasya

**Trace ko aise note mein badlo jisse insaan turant aage badh sake.**

```text
Input
1
{"goal": "Bed and desk by Friday", "question": "Is 18:30 fine?", "trace": [{"tool": "hold_item", "ok": true, "say": "Bed B-12 held", "until": "17:00"}, {"tool": "read_order", "ok": true, "say": "Address checked", "until": null}, {"tool": "book_van", "ok": false, "why": "no van before 18:00"}, {"tool": "book_van", "ok": false, "why": "no van before 18:00"}, {"tool": "hold_item", "ok": true, "say": "Desk D-3 held", "until": "19:00"}, {"tool": "book_van", "ok": false, "why": "no van before 18:00"}], "now": "16:40", "room": 300}

Output
["WANTS Bed and desk by Friday", "ASK Is 18:30 fine?", "UNTIL 17:00 Bed B-12 held", "UNTIL 19:00 Desk D-3 held", "NO book_van: no van before 18:00 (x3)", "DONE Address checked"]
```

Chhe calls goal aur question ke peeche chaar lines ban jaati hain. Van ke teen inkaar `(x3)` ke saath ek line hain.

## Samasya samjho

- Holds ka kram time tay karta hai, wo pal nahi jab hold hua tha.
- Jo inkaar baad mein suljh gaya wo khabar nahi hai. Jo aakhri success ke baad aaya wo ab bhi hai.
- Chhooti hui line gini jaati hai, taaki Meena ko pata ho ki aur bhi hai.

> **Note:** Sawaal sabse zaroori hai. "Please take over" insaan ko poori problem de deta hai. "Is 18:30 fine?" use ek phone call deta hai.

## Hal tak pahuncho

### Example 1: 60 characters ki jagah

Goal aur question 40 lete hain. "NO book_lift: office closed" 28 leti hai aur fit nahi hoti. "DONE Ravi told" 15 leti hai aur fit hoti hai, yaani 55 lage. Note "+ 1 more in the log" par khatam hota hai.

**Kyun ye example?** Ye dikhata hai ki ek lambi line se note khatam nahi hota.

### Brute force

Har hisse ke liye trace dobara dekho, aur har inkaar ke liye uske peeche ka sab kuch. Ye sahi aur simple hai, aur chhote traces ke liye theek hai.

### Optimal

Peeche se chalo aur chale hue tools yaad rakho: kisi aur tool ka inkaar ab bhi gina jaata hai. Aage se chalo aur chali hui calls ko teen hisson mein baanto. Chalte hue holds ko time se sort karo. Phir optional lines fit hone tak jodo.

## Code likho

Input padho, `handover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c log c) per case hai aur extra space O(c) hai.

Aam galti: Text ko limit par kaat dena. Tab aakhri line aadha vaakya hoti hai, aur ho sakta hai sabse zaroori hold hi kat jaaye.

**Note us kaam ke liye likho jo insaan ab karega, us ke liye nahi jo agent ne kiya.**
