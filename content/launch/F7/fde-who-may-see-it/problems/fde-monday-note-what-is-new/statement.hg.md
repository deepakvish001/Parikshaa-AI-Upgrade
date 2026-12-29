**`news(person, then, log, sources)` likho: ek person ko batao ki uske pichhle note ke baad files mein kya badla.**

Law firm ke helper ne ek partner ko hafte ke log ki har line gina di. Zyadatar lines ek doosre ko kaat deti thi, aur kuch mein aisi files ke naam the jinka use pata nahi hona chahiye. Sirf pichhle note ke pal ko abhi se milao, **is person ki nazar se**.

`then` pichhle note ke waqt ki haalat hai: `{"groups": {...}, "files": {...}}`. `groups` group ke naam se uske logon tak le jaata hai. `files` ID se `{"readers": [...], "parts": {...}}` tak; `parts` `"1"` se `"9"` ko texts tak. Person file tab khol sakta hai jab `readers` mein uska naam ho ya koi group jisme wo hai.

`log` mein hai ki tab se kya hua, kram se. `do` inme se ek hai:

- `add`: `file` `readers` aur `parts` ke saath daali jaati hai, ya pehle se ho to badal di jaati hai.
- `delete`: `file` jaati hai.
- `edit`: `file` ke `part` ko text `text` milta hai; part naya ho sakta hai. `cut`: `part` jaata hai.
- `share`, `unshare`: `with` (person ya group) `file` ke `readers` mein daala ya nikaala jaata hai.
- `join`, `leave`: `who` `group` mein aata hai, jo naya ho sakta hai, ya usse jaata hai.

Aisi file ki line jo us pal hai hi nahi, ya jisse kuch nahi badalta (doosra `share`), kuch nahi karti.

**Ek dict return karo:**

- `new`: files jo person **abhi** khol sakta hai aur tab nahi khol sakta tha.
- `gone`: files jo wo tab khol sakta tha aur abhi nahi, band hui ya delete hui. **Wajah mat batao.**
- `changed`: har us file ke liye jo wo tab khol sakta tha **aur** abhi khol sakta hai, wo parts jinka text ab alag hai, ya jo aaye ya gaye. Jis file mein aisa part nahi, use chhod do.
- `sources`: diye hue `sources` wo jagahein `[file, part]` hain jo note quote karta hai; person un sabko khol sakta tha. Har ek ke liye, kram se, batao ki quote kiya hua text abhi kahan hai: wahi jagah, agar wahan ka text nahi badla; warna **usi file** ka sabse chhota part jisme theek yahi text hai; warna `None`, tab bhi jab file `gone` mein hai.
- `note`: `"holds"` agar koi source `None` nahi, warna `"write again"`.

`new`, `gone` aur parts ki lists sorted hain.
