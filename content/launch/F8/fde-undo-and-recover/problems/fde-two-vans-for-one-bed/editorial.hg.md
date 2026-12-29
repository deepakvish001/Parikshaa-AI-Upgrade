## Samasya

**Har request mein ek cheez ek hi baar karo, chahe model use kitni bhi baar aur kinhi bhi shabdon mein maange.**

```text
Input
1
{"cards": {"book_van": {"same": ["order", "leg"], "free": ["note"]}}, "calls": [{"request": "Q-1", "id": "c-1", "tool": "book_van", "args": {"order": "R-310", "leg": "delivery", "slot": "Tue 10-12"}}, {"request": "Q-1", "id": "c-2", "tool": "book_van", "args": {"slot": "Tue 10-12", "leg": "delivery", "order": "R-310"}}, {"request": "Q-1", "id": "c-3", "tool": "book_van", "args": {"order": "R-310", "leg": "pickup", "slot": "Tue 10-12"}}], "refuse": []}

Output
{"answers": [{"ok": true, "ref": "D-1"}, {"ok": true, "ref": "D-1"}, {"ok": true, "ref": "D-2"}], "desk": [["book_van", {"leg": "delivery", "order": "R-310", "slot": "Tue 10-12"}], ["book_van", {"leg": "pickup", "order": "R-310", "slot": "Tue 10-12"}]]}
```

Delivery ki dono calls mein `id` aur fields ka kram alag hai. Request, tool, `R-310` aur `delivery` barabar hain, isliye van ek hi hai.

## Samasya samjho

- Kaunse fields cheez ka naam batate hain, ye har tool ke liye customer ke saath tay hota hai. Wo card par likha hai.
- Doosri details na repeat hain na nayi cheez. Wo model ke liye ek sawaal hain.
- Mana hone ka matlab hai ki kaam hua nahi.

> **Note:** Book ho chuki van ka slot badalne ke liye agent ko alag tool chahiye, jaise `move_van`. Case 4 model ko wahin le jaata hai.

## Hal tak pahuncho

### Example 1: do din ka hold, phir paanch din ka

Bed ke liye `hold_item`, 2 din: ho gaya, `D-1`. Wahi 5 din ke saath: "done before", `first` mein 2 din. Wahi phir 2 din ke saath: jawab `D-1`.

**Kyun ye example?** Beech ka takraav us cheez ko nahi mitana chahiye jo sach mein hui thi.

### Brute force

Har call ko pehle chali hui har call se field dar field milao. Ye sahi hai, par baat jitni lambi, kaam utna zyada.

### Optimal

`json.dumps` se request, tool aur `same` values ki text key banao, taaki hisse alag rahein aur key disk par jaakar bhi bachi rahe. Uske neeche jawab aur args rakho. Phir details compare karo, khaali walon ke bina.

## Code likho

Input padho, `do_once` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a) per call hai aur extra space O(c) hai.

Aam galti: Call ke `id` ko key banana. Wo do baar bheji hui line se bachata hai, par dobara plan banane wala model purani ichchha ko naya `id` de deta hai.

**Repeat apne matlab se pehchana jaata hai, number se nahi.**
