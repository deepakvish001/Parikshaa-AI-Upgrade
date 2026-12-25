Hostel app rooms, students aur floors ko aise objects aur arrays mein rakhta hai jo ek doosre ko point karte hain. Room apne floor ko point karta hai aur floor wapas room ko, isliye `JSON.stringify` error deta hai.

**Function `safeStringify(root)` likho.** Ye `root` ka JSON text waise hi return karta hai jaise `JSON.stringify` likhta hai, do badlaav ke saath:

- jo object ya array `root` se us tak ke **raaste par pehle se khula hai** (khud wo ya uska koi parent) use `"[Circular]"` likha jaata hai;
- jis property ya array item ki value `undefined` hai use `"[Missing]"` likha jaata hai.

Wahi object **alag** raaston par do baar mile to wo circular nahi hai: dono baar poora likho. Objects ko badlo mat. Program function do baar call karta hai aur text print karta hai.
