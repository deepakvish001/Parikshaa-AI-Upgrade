Kai desks ke moves ko time ke kram mein ek diary mein milao, aur zaroorat se zyada pages mat padho.

Ek chori ke baad auditor ko museum ke objects ki ye diary chahiye. Har desk, jinmein ek London mein hai, apni lambi list rakhta hai, aur auditor sirf shuru ka hissa padhta hai.

**`first_moves(desks, need)` likho.** Desk ka ek `name` hai aur `desk.page(cursor)`, jo ek call karke `{"moves": [...], "next": ...}` lautata hai. Pehle page ka cursor `None` hai; aakhri page ke baad `next` `None` hota hai. Page khaali ho sakta hai, chahe uske baad aur hon. Move aisa hota hai: `{"at": "2026-03-02T09:30:00+05:30", "object": "C-12"}`.

- `at` local time hai, **UTC se apni doori ke saath**: `+05:30`, `-05:00`, ya khud UTC ke liye `Z`. `09:30+05:30` aur `04:00Z` ek hi pal hain. Ek desk alag alag dooriyan use kar sakta hai.
- Har desk ke moves pehle se usi kram mein hain jismein wo hue.
- Ek hi pal ke moves: pehle us desk ke jo `desks` mein pehle hai; desk ke andar uska apna kram.

**Page tabhi maango jab zaroori ho.**

1. Tabhi maango jab tum diary ka agla move chunne wale ho, aur kisi aise desk ka koi bacha hua move tumhare paas nahi jiske aur pages hain.
2. Tab us desk se maango, page dar page, jab tak uska ek move haath mein na aaye ya wo khatam na ho jaaye.
3. Diary mein `need` moves ho jaayein to kisi se kuch mat maango.

**Diary ke pehle `need` moves return karo**, har ek `[desk name, object]` ki tarah. Saare desks milakar kam hon to saare return karo.
