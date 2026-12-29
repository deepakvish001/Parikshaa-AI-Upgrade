## Samasya

**Har call ko us naam ke tool se chalao aur har jawab call ke ID ke saath wapas bhejo.**

```text
Input
1
{"rooms": {"204": "clean", "310": "dirty"}, "bills": {"B7": 45000}, "tools": [{"name": "room_status", "does": "status"}, {"name": "bill_due", "does": "due"}], "calls": [{"id": "c1", "tool": "bill_due", "args": {"bill": "B7"}}, {"id": "c2", "tool": "room_status", "args": {"room": "310"}}]}

Output
[{"id": "c1", "result": 45000}, {"id": "c2", "result": "dirty"}]
```

Bill B7 par 45000 paise baaki hain aur room 310 ganda hai, isliye yahi do results hain, calls ke kram mein.

## Samasya samjho

- `run` ek function hai jo dict mein rakha hai. Use baaki functions ki tarah hi call karte hain.
- `id` model ko batata hai ki kaunsa jawab kis sawaal ka hai.
- Khaali jawab bhi khabar hai: "kuch baaki nahi" hi guest sunna chahta tha.

> **Note:** Pehle version mein log aksar `if name == ...` ki lambi chain likhte hain. Table behtar hai: naya tool jodna data ki ek line hai, aur wahi table baad mein model ko tools ki list bhi de sakti hai.

## Hal tak pahuncho

### Example 1: ek chhota hotel jo rooms ka naam apne tareeke se bolta hai

Common list mein `room_status` hai, jo "clean" deta hai. Hotel apna `room_status` jodta hai, jo "Room 5 is clean." deta hai. Table left se right bharti hai, isliye doosra function pehle ki jagah le leta hai. Room 5 ki call ab sentence deti hai.

**Kyun ye example?** Ye dikhata hai ki bharne ka kram hi tay karta hai kaun jeetega, bina kisi alag check ke.

### Brute force

Har call ke liye tools ki list ant se dekho jab tak naam mil na jaaye. Ye sahi hai, par har call ke liye wahi list dobara dekhni padti hai, aur "baad wala jeetega" wala rule loop ki disha mein chhup jaata hai.

### Optimal

Dict ek baar bharo. Jo naam dobara aaye, wo purane function ko hata deta hai. Phir har call ek lookup, ek run aur jawab ki list mein ek dict hai. Arguments gayab hon to khaali dict do.

## Code likho

Input padho, `answer_calls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + c) per case hai aur extra space O(n) hai.

Aam galti: Jawab bhejne se pehle `if result:` likhna. Tab 0 paise wala jawab gayab ho jaata hai, aur model intezaar karta hai ya khud kuch bana leta hai.

**Table tool dhoondhti hai, ID jawab ko sahi jagah pahunchata hai.**
