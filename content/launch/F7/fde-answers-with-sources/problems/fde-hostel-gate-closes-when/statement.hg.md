"Hostel ka gate kab band hota hai?" Sarvodaya University ke helper ne Monday ko 9 pm bola aur Tuesday ko 10 pm. Dono asli circulars se aaye: purane koi website se hatata nahi, aur agle term ke pehle se wahan hain. Sab ek saath model tak pahunche, aur usne ek chun liya.

Prompt banne se pehle ise saaf karo. **`rules_today(passages, day)` likho.** `day` ek date hai, jaise `"2026-03-14"`. Har passage ek dict hai:

- `id`;
- `topic`: wo kya tay karta hai, jaise `hostel/gate`, ya `None`, yaani aam text jise koi circular nahi badalta;
- `issued`: jis din sign hua;
- `starts`: pehla din jab wo laagu hai, `issued` se pehle ya baad;
- `ends`: aakhri din jab wo laagu hai, ya `None` agar koi ant nahi;
- `text`: rule, ya `None` jab ye circular apne topic ka pehle wala rule bas **wapas leta** hai.

Passage **laagu** hai agar `starts <= day` ho aur `day` `ends` ke baad na ho. Ek topic ke jo passages laagu hain, unme sirf **sabse naya** ginta hai: jiska `starts` sabse baad ka hai; barabar ho to jiska `issued` sabse baad ka hai; phir bhi barabar ho to jo list mein baad mein hai. Agar sabse naya rule wapas leta hai, to aaj is topic par koi rule nahi hai.

`{"use": use, "aside": aside}` return karo. `use` mein prompt ke liye ids hain, list ke kram mein: har topic ka sabse naya rule, aur bina topic wala har passage jo laagu hai. `aside` har doosre id ke liye kaaran batata hai:

- `"not yet"`: wo `day` ke baad shuru hota hai;
- `"over"`: wo khatam ho chuka hai;
- `"taken back"`: wo apne topic ka sabse naya hai aur usme text nahi hai;
- `"older"`: wo laagu hai, par usi topic ka naya wala bhi laagu hai.
