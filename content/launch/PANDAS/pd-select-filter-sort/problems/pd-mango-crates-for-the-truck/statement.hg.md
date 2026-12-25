Ek farm `crates` table rakhta hai, columns `cid` (crate number), `fruit`, `field` aur `kg`.

Crate truck par tab jaata hai jab ye sab sahi hon:
- uska `fruit` list `wanted` mein se ek ho,
- uska `field` list `sprayed` mein **na** ho (un fields par is hafte spray hua hai),
- uska `kg` kam se kam `low` aur `high` se **kam** ho.

**Function `crates_to_load(crates, wanted, sprayed, low, high)` likho.** Truck par jaane wale crates ki rows table ke order mein return karo.

Program kai test cases padhta hai, har ek ke liye tumhara function ek baar call karta hai aur crates ki ginti, unka total wazan aur unke numbers print karta hai.
