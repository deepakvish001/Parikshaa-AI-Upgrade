## Samasya

**Results ka aisa page banao jo akshar tak wahi hota agar band files hoti hi nahi.**

```text
Input
2
{"person": {"name": "omar", "groups": ["@trainees"]}, "size": 2, "cap": 100, "files": [{"id": "F-3", "score": 8, "readers": ["@trainees"]}, {"id": "F-1", "score": 5, "readers": ["omar"]}], "between": []}
{"person": {"name": "omar", "groups": ["@trainees"]}, "size": 2, "cap": 1, "files": [{"id": "F-3", "score": 8, "readers": ["@trainees"]}, {"id": "F-2", "score": 8, "readers": ["@trainees"]}, {"id": "F-1", "score": 5, "readers": ["omar"]}], "between": []}

Output
[{"count": 2, "hits": [["F-3", 8], ["F-1", 5]], "next": null}]
[{"count": 1, "hits": [["F-2", 8], ["F-3", 8]], "next": ["F-3", 8]}]
```

Case 1 mein doosri aur aakhri dikhne wali file page par hai, isliye `next` khaali hai. Case 2 mein teesri file aage hai, aur cursor `F-3` ka naam leta hai, jo Omar ne abhi dekhi. Count `cap` par rukta hai.

## Samasya samjho

- `engine.total()` firm ke liye sach hai aur reader ke liye leak.
- `next` aisi file ka vaada hai jo ye person sach mein khol sakta hai.
- Cursor kram mein ek jagah hai, jo pehle dikh chuki row se batayi jaati hai.

> **Note:** Type karte waqt ke suggestions, filters ke saath likhe numbers aur jawab mein laga time bhi isi tarah leak kar sakte hain. Har ek se yahi sawaal poocho.

## Hal tak pahuncho

### Example 1: hospital ki appointments list, front desk se dekhi hui

Kram mein scores aur rights: 9 band, 8 khuli (`A`), 8 band, 5 khuli (`B`), 5 band. `size` 1 ke saath pehla page `A` dikhata hai, count 2, next `A`. Ab `A` band ho jaaye to agla page (8, `A`) ke peeche se shuru hota hai: `B` dikhata hai, count 1, next khaali.

**Kyun ye example?** Band rows khuli rows ke pehle, beech mein aur baad mein hain, aur koi bhi mehsoos nahi hoti.

### Brute force

Band files ke bina ek firm banao aur wahan sabse seedha page banao. Ye task ka matlab hai, code mein likha hua. Par har page ke liye sab kuch dobara sort hota hai, jabki engine wo kar chuka hai.

### Optimal

Batch ke baad batch padho. Jo khul nahi sakti use chhodo. Har khuli file gino, aur jagah ke baad wali tab tak jodo jab tak `size + 1` na ho jaayein. Wo ek zyada wali kabhi dikhti nahi, bas tay karti hai ki `next` hai ya nahi. Count aur page dono tay ho jaayein to jaldi ruk jao.

## Code likho

Input padho, `page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) per page hai aur extra space O(cap + size) hai.

Aam galti: Ye poochhna ki engine ke paas aur hits hain ya nahi, bajaye iske ki is person ke paas hain ya nahi. Filter ekdum sahi tha, aur khaali doosre page ne phir bhi kahani bata di.

**Page ka har number un rows se aana chahiye jo ye reader dekh sakta hai.**
