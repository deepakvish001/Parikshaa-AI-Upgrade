Ek judge kal tak jaanna chahte hain: firm mein ek witness statement ka sealed page kisne dekha, aur sabse pehle kab? Page file `F-88` mein revision 3 ke saath aaya; har baad wale revision mein bhi hai, pehle walon mein nahi. Helper ek trail chhodta hai, par file khud bahut kam logon ne kholi. Zyadatar ne wo **answers** padhe jo usse likhe gaye, ya wo answers jo un answers se likhe gaye.

**`who_saw(trail, file, rev)` likho.** `{"saw": [...], "unclear": [...]}` return karo.

`trail` teen servers ki lines ki list hai. Wo **kisi kram mein nahi** hain, aur kuch lines do baar aayi hain. `at` `2026-03-02T12:05` jaisa text hai; pehle wala time chhota text hai.

- `{"kind": "open", "at", "who", "file", "rev"}`: `who` ne file ka ye revision khola.
- `{"kind": "answer", "at", "who", "id", "found", "sources", "used"}`: helper ne answer `id` likha aur `who` ko dikhaya. Wo `sources` se likha gaya, `[file, rev]` ki list, aur pehle ke answers `used` se, IDs ki list. `found` wo files hain jo search laayi par model ko kabhi nahi mili: unhe kisi ne nahi dekha.
- `{"kind": "pass", "at", "who", "id"}`: answer `id` `who` ko aage diya gaya, aur usne usi pal padha.

Answer page ko **le jaata** hai jab uska koi source `file` ho, revision `rev` ya uske baad ka, ya jab uske use kiye answers mein se koi page ko le jaata ho. Koi answer khud ko kabhi use nahi karta, na seedha na ghoom kar.

Ek server ki kuch lines kho gayi. Isliye `used` ya koi `pass` aise answer ka naam le sakta hai jiski **`answer` line hai hi nahi**. Usme kya tha, koi nahi jaanta. Answer **unclear** hai jab trail ke hisaab se wo page nahi le jaata, par wo khud aisa khoya hua answer hai, ya usne koi unclear answer use kiya.

- `saw`: har wo person jisne file revision `rev` ya baad wale mein kholi, ya jise aisa answer dikhaya ya aage diya gaya jo page le jaata hai. Entry `{"who", "at", "how"}` **sabse pehle** aise pal ki hai; `how` `"file"` hai, ya answer ki ID. Agar ek person ke usi pehle pal par kai hon, to `"file"` pehle, phir sabse chhoti ID (text ki tarah). Entries ko `at` se sort karo, phir `who` se.
- `unclear`: un sabke naam jo `saw` mein nahi hain par jinhe unclear answer dikhaya ya aage diya gaya, sorted. Judge ko batana hoga ki hum keh nahi sakte.
