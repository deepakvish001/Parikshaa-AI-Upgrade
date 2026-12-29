**`PagedRows` class likho**, jo purani class `PageReader` ko inherit karti hai aur `Rows` interface bhi deti hai, taaki results ke pages ek sequence ki tarah padhe ja saken.

`PageReader(server)` diya hua hai aur badla nahi ja sakta:

- `pageSize()` aur `pageCount()` muft hain. 0 pages bhi ho sakte hain.
- `loadPage(number)` server se ek page maangta hai aur uske items deta hai. Pages ki ginti **1 se** hai. Har page bhara hota hai, sirf aakhri chhota ho sakta hai; usme kam se kam ek item hota hai.

`PagedRows(server)` in teen methods ko bilkul waisa hi rakhta hai, aur `Rows` wale jodta hai. Yahan jagah saare pages par **0 se** gini jaati hai:

- `size()`: kul kitne items hain.
- `get(index)`: is jagah ka item, ya `none` shabd jab aisi jagah hai hi nahi.
- `take(start, count)`: jagah `start` se aage zyada se zyada `count` items ki nayi list, kram mein; items khatam ho jaayen to chhoti ya khaali. Caller list ko badal sakta hai.

Page load karna dheema hai, isliye `Rows` kam se kam load kare:

- Object banane par kuch load nahi hota. `size()` ko sirf aakhri page chahiye.
- 3 ke pages hon to page 1 jagah 0 se 2 ka hai, page 2 jagah 3 se 5 ka, aur aise hi aage, tab bhi jab aakhri page chhota ho. `get` aur `take` sirf maangi hui jagahon ke wo pages load karte hain jo sach mein hain, chhote number wala pehle.
- Jo page `size`, `get` ya `take` ne load kiya wo **rakha jaata hai, aur wo use phir kabhi load nahi karte**. Jo pages purana program `loadPage` se load karta hai wo rakhe hue nahi gine jaate.
- Har `PagedRows` ke apne pages hain.

Python mein purane methods `page_size`, `page_count` aur `load_page` hain.
