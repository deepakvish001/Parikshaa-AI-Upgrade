Kochi ki ek food delivery ka head office khush hai: complaint sorter ka version 2 purane se zyada complaints sahi karta hai. Biju, jo gire hue khaane (spilt) ki queue dekhta hai, khush nahi hai: "Meri queue pehle behtar thi." Dono baatein sach ho sakti hain. Tumhare paas wahi test complaints hain jo dono versions ne sort ki, aur tum Biju ka pehlu bhi dikhana chahte ho.

**`who_lost(rows)` likho.** Har row ek test complaint hai:

`{"kind": "spilt", "old_ok": true, "new_ok": false}`

`kind` wo hai jo complaint asal mein hai. `old_ok` aur `new_ok` batate hain ki har version ne use sahi sort kiya ya nahi. Ek dict return karo:

- `of`, `old`, `new`: kitni complaints hain, aur unme se har version ne kitni sahi ki, saare kinds milakar;
- `overall`: `"better"` agar `new`, `old` se bada hai, `"worse"` agar chhota, warna `"same"`;
- `worse_kinds`: har wo kind jisme naye version ke sahi jawab purane se **kam** hain, `[kind, lost, of]` ki tarah. `lost` us kind mein purane version ke sahi jawab minus naye ke; `of` us kind ki complaints ki ginti.

Sabse pehle wo kind rakho jisne apni complaints ka sabse bada **hissa** khoya, yaani `lost / of`. Barabar hisse wale kinds alphabetical order mein.
