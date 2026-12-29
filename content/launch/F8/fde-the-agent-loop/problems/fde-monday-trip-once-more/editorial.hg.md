## Samasya

**Badle hue agent ko Monday ke answers ke saath Monday phir se jeene do, aur batao ki wo kahan kuch aur karta.**

```text
Input
1
{"trace": [{"tool": "price", "args": {"boat": "B-7", "request": 11}, "answer": 9000}, {"tool": "hold", "args": {"boat": "B-7", "request": 12}, "answer": "held"}, {"tool": "price", "args": {"boat": "B-7", "request": 13}, "answer": 9500}], "changing": ["hold"], "ignore": ["request"], "calls": [{"tool": "price", "args": {"request": 71, "boat": "B-7"}}, {"tool": "hold", "args": {"request": 72, "boat": "B-7"}}, {"tool": "price", "args": {"request": 73, "boat": "B-7"}}], "text": "It costs 9500."}

Output
{"given": [9000, "held", 9500], "returned": {"end": "done", "not_asked": 0, "text": "It costs 9500."}}
```

Dono prices same args se poochhi jaati hain. Pehli hold se pehle hai aur use 9000 milta hai, doosri uske baad aur use 9500.

## Samasya samjho

- Lookups kisi aur kram mein aa sakte hain, aur ye agent ki galti nahi.
- Kisi aur kram mein ya kisi aur boat ka hold ek alag trip hai.
- `left` failure nahi hai. Wo team ko batata hai ki insaan ko kaunsi call dekhni chahiye.

> **Note:** Asli shikayaton ki aisi bees chats jodo, aur agent ka har badlaav ek minute mein un sab par aazmaya ja sakta hai, bina supplier aur bina bill.

## Hal tak pahuncho

### Example 1: teen baar poochhi gayi price

Record mein ek section mein price do baar hai, 9000 aur 9200. Agent teen baar poochhta hai aur 9000, 9200 aur 9200 paata hai. Saare answers diye gaye, isliye is section ke liye `not_asked` 0 hai.

**Kyun ye example?** Isme dono niyam dikhte hain, ek ke baad ek aur phir aakhri dobara.

### Brute force

Agent ki har call ke liye record mein abhi ki jagah se pehle aur baad ke holds dhoondho, aur call ko beech ki har cheez se milao. Sahi hai, par record baar baar padhta hai.

### Optimal

Har call se ek text banao, ignore wali fields ke bina aur sorted naamon ke saath. Record ko uski changing calls par kaat kar text se answers tak ke dicts banao. Phir section ka number aur har text ki ginti rakho. Changing call ek section aage le jaati hai aur ginti khaali karti hai.

## Code likho

Input padho, `replay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size of the trace and the calls) hai aur extra space O(size of the trace) hai.

Aam galti: Poore record ke liye call se answer tak ek hi dict. Ye chalta lagta hai, jab tak wahi sawaal hold se pehle aur baad mein na poochha jaaye, aur galat price theek wahin se aayi thi.

**Recorded answer sirf us pal ke liye sach hai jisme wo diya gaya tha.**
