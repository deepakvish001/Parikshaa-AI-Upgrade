**`rules_today(passages, day)` likho: ek din par laagu passages chuno.**

University ke helper ne hostel gate ke do alag time bataye. Purane circulars website par pade rehte hain, aur agle term ke pehle se wahan hain.

`day` ek date hai, jaise `"2026-03-14"`. Har passage ek dict hai:

- `id`;
- `topic`: wo kya tay karta hai, jaise `hostel/gate`, ya `None`, yaani aam text jise koi circular nahi badalta;
- `issued`: jis din sign hua;
- `starts`: pehla din jab wo laagu hai, `issued` se pehle ya baad;
- `ends`: aakhri din jab wo laagu hai, ya `None`;
- `text`: rule, ya `None` agar ye circular apne topic ka pehle wala rule bas **wapas leta** hai.

Niyam:

1. Passage **laagu** hai agar `starts <= day` ho aur `day` `ends` ke baad na ho.
2. Ek topic ke laagu passages mein sirf **sabse naya** ginta hai: sabse baad ka `starts`, phir sabse baad ka `issued`, phir jo list mein baad mein hai.
3. Sabse naye mein text na ho to aaj us topic par koi rule nahi.

**`{"use": use, "aside": aside}` return karo.** `use` mein, list ke kram mein, har topic ke sabse naye rule ki id hai aur bina topic wale har laagu passage ki. `aside` har doosre id ka kaaran batata hai:

- `"not yet"`: wo `day` ke baad shuru hota hai;
- `"over"`: wo khatam ho chuka hai;
- `"taken back"`: wo apne topic ka sabse naya hai aur usme text nahi;
- `"older"`: wo laagu hai, par usi topic ka naya wala bhi laagu hai.
