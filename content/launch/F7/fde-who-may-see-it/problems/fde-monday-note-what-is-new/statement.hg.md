Har Somvaar helper ek bade zameen ke case par Leela, ek partner, ke liye note likhta hai. Is hafte wo poochhti hain: "Mere pichhle note ke baad kya badla, aur kya wo note ab bhi sahi hai?" Pehli koshish ne hafte ke log ki saari 212 lines gina di. Zyadatar ek doosre ko kaat deti thi, aur kuch mein aisi files ke naam the jinke hone ka bhi Leela ko pata nahi hona chahiye.

**`news(person, then, log, sources)` likho.** Pichhle note ke pal ko abhi se milao, **is person ki nazar se**.

`then` pichhle note ke waqt ki haalat hai: `{"groups": {...}, "files": {...}}`. `groups` group ke naam se uske logon ke naamon tak le jaata hai. `files` ID se `{"readers": [...], "parts": {...}}` tak; `parts` `"1"` se `"9"` ko texts tak le jaata hai. Person file tab khol sakta hai jab `readers` mein uska naam ho ya koi group jisme wo hai.

`log` mein hai ki tab se kya hua, kram se. `do` inme se ek hai:

- `add`: `file` `readers` aur `parts` ke saath daali jaati hai; pehle se ho to badal di jaati hai.
- `delete`: `file` jaati hai.
- `edit`: `file` ke `part` ko text `text` milta hai; jo part nahi tha wo naya hai. `cut`: `part` jaata hai.
- `share`, `unshare`: `with` (person ya group) `file` ke `readers` mein daala ya nikaala jaata hai.
- `join`, `leave`: `who` `group` mein aata hai ya usse jaata hai. Jo group nahi tha wo naya hai.

Aisi file ki line jo us pal hai hi nahi, ya jisse kuch nahi badalta (doosra `share`), kuch nahi karti.

Ek dict return karo:

- `new`: files jo person **abhi** khol sakta hai aur tab nahi khol sakta tha.
- `gone`: files jo wo tab khol sakta tha aur abhi nahi khol sakta. **Wajah mat batao**: delete hui aur band hui file ek jaisi dikhti hai.
- `changed`: har wo file jo wo tab khol sakta tha **aur** abhi khol sakta hai, usse un parts tak jinka text ab alag hai, ya jo aaye ya gaye. Jis file mein aisa part nahi, use chhod do.
- `sources`: `sources` wo jagahein `[file, part]` hain jo pichhla note quote karta hai; person un sabko khol sakta tha. Har ek ke liye, usi kram mein, wo jagah do jahan quote kiya hua text abhi hai: wahi jagah, agar wahan ka text nahi badla; warna **usi file** ka sabse chhota part jisme theek yahi text hai; warna `None`, tab bhi jab file `gone` mein hai.
- `note`: `"holds"` agar koi source `None` nahi, warna `"write again"`.

`new`, `gone` aur parts ki lists sorted hain.
