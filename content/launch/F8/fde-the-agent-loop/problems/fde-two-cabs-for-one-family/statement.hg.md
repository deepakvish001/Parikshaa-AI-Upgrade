Booking steps ki list chalao jo kisi bhi pal crash ho sakti hai, aur restart ke baad kuch bhi do baar book kiye bina aage badho.

Ek tour operator ka agent booking ke beech mein restart hua, aur ek parivaar ke liye do cabs aa gayi.

**`run_steps(steps, journal, desk)` likho.** `steps` `{"tool": name, "args": {...}}` ki list hai, jo kram se karni hai. Crash par `Crash` raise hota hai; use catch mat karo. Phir `run_steps` unhi steps ke saath dobara call hota hai, aur uske paas sirf journal hai.

- `journal.entries()` ab tak likhi saari entries kram se lautata hai; `journal.add(entry)` ek dict likhta hai. Jo likha gaya wo rehta hai.
- `desk.do(tool, args, ref)` supplier ke yahan step karta hai aur result lautata hai, ek dict. `ref` tumhara apna text hai, jo booking ke saath rehta hai. Crash supplier ke karne se **pehle** aa sakta hai, ya uske karne ke **baad** par tumhe result milne se pehle.
- `desk.kind(tool)` batata hai ki supplier kya kar sakta hai:

| Kind | Iska matlab |
|---|---|
| `"read"` | sirf kuch dekhta hai; dobara karne se kisi ka nuksaan nahi |
| `"key"` | jo `ref` wo is tool ke liye dekh chuka hai, us par kuch book nahi karta aur pehla result lautata hai |
| `"find"` | har baar phir book karta hai, par `desk.find(tool, ref)` is `ref` wali booking ka result lautata hai, ya `None` |
| `"blind"` | har baar phir book karta hai, aur koi tumhe bata nahi sakta |

Niyam:

1. Ek step ke liye kuch bhi do baar book nahi hona chahiye.
2. Jis step ka result tum likh chuke ho wo dobara kabhi nahi hota, read bhi nahi.
3. Same tool aur same args wale do steps phir bhi do steps hain.
4. Jo blind step shuru hua aur jiska result kabhi nahi aaya, wo unsure hai. Use dobara mat karo, aur **agle steps par badho**.

**Har step ki ek entry wali list return karo:** `{"result": ...}`, ya unsure step ke liye `{"unsure": True}`.
