Ek chori ke baad auditor ko ek hi diary chahiye: museum ke saare desks se object ki har movement, usi kram mein jismein wo hui. Coins, photos, manuscripts aur London ka ek loan office, sab ka apna system hai. Desks ki lists lambi hain, aur auditor sirf shuru ka hissa padhta hai, isliye tumhara code sab kuch na laaye.

**`first_moves(desks, need)` likho.** Saanjhi diary ke pehle `need` moves return karo, har ek `[desk name, object]` ki tarah. Saare desks milakar kam hon to saare return karo.

Desk ka ek `name` hai aur `desk.page(cursor)`, jo ek call karke `{"moves": [...], "next": ...}` lautata hai. Pehle page ka cursor `None` hai; aakhri page ke baad `next` `None` hota hai. Page khaali ho sakta hai, chahe uske baad aur hon. Move aisa hota hai: `{"at": "2026-03-02T09:30:00+05:30", "object": "C-12"}`.

- `at` local time hai, **UTC se apni doori ke saath**: `+05:30`, `-05:00`, ya khud UTC ke liye `Z`. `09:30+05:30` aur `04:00Z` ek hi pal hain. Ek desk alag alag dooriyan use kar sakta hai.
- Har desk ke moves pehle se usi kram mein hain jismein wo hue.
- Ek hi pal ke moves: pehle us desk ke jo `desks` mein pehle hai; desk ke andar uska apna kram.

**Page tabhi maango jab zaroori ho.** Tum diary ka agla move chunne wale ho, aur kisi aise desk ka koi bacha hua move tumhare paas nahi jiske aur pages hain: sirf tab us desk se maango, page dar page, jab tak uska ek move haath mein na aaye ya wo khatam na ho jaaye. Diary mein `need` moves ho jaayein to kisi se kuch mat maango.

Function ke aas paas ka program desks ban jaata hai. Wo diary aur har desk se maange gaye pages ki ginti print karta hai.
