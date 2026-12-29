**`who_saw(trail, file, rev)` likho: law firm ke audit trail se pata karo ki sealed page kisne dekha, aur sabse pehle kab.**

Ek judge poochhte hain. Page `file` mein revision `rev` ke saath aaya, aur har baad wale revision mein bhi hai. File kam logon ne kholi; zyadatar ne wo **answers** padhe jo helper ne usse likhe, ya jo un answers se likhe gaye.

`trail` lines ki list hai, **kisi kram mein nahi**, kuch lines do baar. `at` `2026-03-02T12:05` jaisa text hai; pehle wala time chhota text hai.

- `{"kind": "open", "at", "who", "file", "rev"}`: `who` ne file ka ye revision khola.
- `{"kind": "answer", "at", "who", "id", "found", "sources", "used"}`: helper ne answer `id` likha aur `who` ko dikhaya. Wo `sources` se likha gaya, `[file, rev]` ki list, aur pehle ke answers `used` se, IDs ki list. `found` wo files hain jo search laayi par model ko kabhi nahi mili: unhe kisi ne nahi dekha.
- `{"kind": "pass", "at", "who", "id"}`: `who` ko answer `id` aage diya gaya, aur usne usi pal padha.

Niyam:

1. Answer page ko **le jaata** hai jab uska koi source `file` ho, revision `rev` ya baad ka, ya jab uska use kiya koi answer page ko le jaata ho. Koi answer khud ko kabhi use nahi karta, na seedha na ghoom kar.
2. Kuch lines kho gayi hain, isliye `used` ya koi `pass` aise answer ka naam le sakta hai jiski **`answer` line hai hi nahi**. Answer **unclear** hai jab trail ke hisaab se wo page nahi le jaata, par khud aisa khoya hua answer hai ya usne koi unclear answer use kiya.

**`{"saw": [...], "unclear": [...]}` return karo:**

- `saw`: har wo person jisne file revision `rev` ya baad wale mein kholi, ya jise page le jaane wala answer dikhaya ya aage diya gaya. Entry `{"who", "at", "how"}` **sabse pehle** aise pal ki hai; `how` `"file"` hai ya answer ki ID. Usi pal par kai hon to `"file"` pehle, phir sabse chhoti ID (text ki tarah). Entries ko `at` se sort karo, phir `who` se.
- `unclear`: un sabke naam, sorted, jo `saw` mein nahi hain par jinhe unclear answer dikhaya ya aage diya gaya.
