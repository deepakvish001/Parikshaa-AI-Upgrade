Pahaadon mein ek chhota archive 300,000 palm leaf records apne computer ki file mein export karta hai. Wahan raat mein kai baar bijli jaati hai. Har cut ke baad computer tumhara export phir se shuru karta hai. Ek subah file mein records do baar the, doosri subah kuch gaayab the.

**`run_export(client, disk)` likho.** Ek run pages padhta hai aur file mein likhta hai jab tak export poora na ho, phir kuch return nahi karta. Bijli ka cut run ko neeche ki **kisi bhi call ke beech mein** khatam kar sakta hai. Tab tumhare variables chale jaate hain; sirf disk bachti hai.

- `client.page(cursor)` `{"rows": [...], "next": ...}` lautata hai. Pehle page ka cursor `None` hai; aakhri page ke baad `next` `None` hota hai.
- `disk.append(rows)` rows ko file ke ant mein likhta hai. Beech mein bijli jaaye to rows ka sirf **pehla hissa** file mein hota hai.
- `disk.keep(n)` file ko uski pehli `n` rows tak kaat deta hai.
- `disk.save(note)` tumhara ek dict rakhta hai, jo text, numbers, `True`, `False` aur `None` se bana ho, pichhle wale ki jagah. Wo poora save hota hai ya bilkul nahi.
- `disk.load()` aakhri saved dict lautata hai, ya `None` agar koi nahi hai.

Ant mein file mein har row **ek baar** honi chahiye, pages ke kram mein. Aur pages dheeme hain, isliye pehle page se dobara shuru mat karo: ek cut ki wajah se zyada se zyada ek page dobara maanga ja sakta hai.

Subah ek timer tumhara export ek baar aur chalata hai, jabki wo poora ho chuka hai. Us run ko koi page nahi maangna hai aur file ko waisa hi chhodna hai.
