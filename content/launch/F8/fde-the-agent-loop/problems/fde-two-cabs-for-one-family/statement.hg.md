Ek tour operator ka agent wo book karta hai jis par customer haan kar chuka hai. Sunday ko uska server beech mein restart hua, aur start ke baad agent aage badha. Monday ko ek parivaar ke hotel ke saamne do cabs khadi thi, aur dono drivers ko paise chahiye the.

**`run_steps(steps, journal, desk)` likho.** `steps` `{"tool": name, "args": {...}}` ki list hai, jo kram se karni hai. Program kisi bhi pal khatam ho sakta hai: `Crash` raise hota hai, use catch mat karo. Phir `run_steps` unhi steps ke saath dobara call hota hai, aur uske paas sirf journal hai.

- `journal.entries()` ab tak likhi saari entries kram se lautata hai; `journal.add(entry)` ek dict likhta hai. Jo likha gaya wo rehta hai.
- `desk.do(tool, args, ref)` supplier ke yahan step karta hai aur result lautata hai, ek dict. `ref` tumhara ek text hai jo supplier booking ke saath rakhta hai. Crash supplier ke karne se **pehle** aa sakta hai, ya uske karne ke **baad** par tumhe result milne se pehle.
- `desk.kind(tool)` batata hai ki supplier kya kar sakta hai:

| Kind | Iska matlab |
|---|---|
| `"read"` | sirf kuch dekhta hai; dobara karne se kisi ka nuksaan nahi |
| `"key"` | jo `ref` wo is tool ke liye dekh chuka hai, us par kuch book nahi karta aur pehla result lautata hai |
| `"find"` | har baar phir book karta hai, par `desk.find(tool, ref)` is `ref` wali booking ka result lautata hai, ya `None` |
| `"blind"` | har baar phir book karta hai, aur koi tumhe bata nahi sakta |

Har step ki ek entry wali list return karo: `{"result": ...}`, ya `{"unsure": True}` us blind step ke liye jo shuru hua aur jiska result kabhi nahi aaya. Koi insaan supplier ko phone karega; use dobara mat karo, aur **agle steps par badho**.

Niyam: jis step ka result tum likh chuke ho wo dobara kabhi nahi hota, read bhi nahi, kyunki customer ne **usi** price par haan kiya hai. Do steps mein same tool aur same args ho sakte hain aur phir bhi wo do hain: bade parivaar ko do cabs chahiye ho sakti hain. Ek step ke liye kuch bhi do baar book nahi hona chahiye.
