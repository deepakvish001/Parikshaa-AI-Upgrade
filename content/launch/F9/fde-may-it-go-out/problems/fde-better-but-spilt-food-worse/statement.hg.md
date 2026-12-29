Complaint sorter ke do versions ko unhi test complaints par compare karo, aur jo kinds kharab hue unki list banao.

Ek food delivery mein version 2 kul milakar zyada complaints sahi karta hai. Biju, jo gire hue khaane (spilt) ki queue dekhta hai, kehta hai ki uski queue pehle behtar thi. Dono sach ho sakta hai.

**`who_lost(rows)` likho.** Har row ek test complaint hai:

`{"kind": "spilt", "old_ok": true, "new_ok": false}`

- `kind`: complaint asal mein kya hai.
- `old_ok`, `new_ok`: har version ne use sahi sort kiya ya nahi.

**Ek dict return karo** jismein hain:

- `of`: kul complaints;
- `old`, `new`: har version ne kitni sahi ki;
- `overall`: `"better"` agar `new`, `old` se bada hai, `"worse"` agar chhota, warna `"same"`;
- `worse_kinds`: `[kind, lost, of]`, har us kind ke liye jismein naye version ke sahi jawab purane se **kam** hain. `lost` matlab kitne kam; `of` us kind ki complaints ki ginti.

`worse_kinds` ko khoye hue **hisse**, `lost / of`, se sort karo, sabse bada pehle; barabar hisse alphabetical order mein.
