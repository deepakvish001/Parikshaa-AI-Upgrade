Records ke pages file mein aise export karo ki kisi bhi pal bijli jaaye to na kuch khoye, na kuch do baar aaye.

Ek chhota archive 300,000 palm leaf records export karta hai. Raat mein kai baar bijli jaati hai, aur har cut ke baad computer export phir se shuru karta hai. Ab tak kuch records do baar aaye, kuch gaayab the.

**`run_export(client, disk)` likho.** Ek run export poora hone tak pages padhkar file mein likhta hai, phir **kuch return nahi karta**. Bijli ka cut run ko neeche ki **kisi bhi call ke beech mein** khatam kar sakta hai. Tab tumhare variables chale jaate hain; sirf disk bachti hai.

- `client.page(cursor)` `{"rows": [...], "next": ...}` lautata hai. Pehle page ka cursor `None` hai; aakhri page ke baad `next` `None` hota hai.
- `disk.append(rows)` rows ko file ke ant mein likhta hai. Beech mein bijli jaaye to sirf rows ka **pehla hissa** likha jaata hai.
- `disk.keep(n)` file ko uski pehli `n` rows tak kaat deta hai.
- `disk.save(note)` pichhle dict ki jagah tumhara naya dict rakhta hai (text, numbers, `True`, `False`, `None`). Wo poora save hota hai ya bilkul nahi.
- `disk.load()` aakhri saved dict lautata hai, ya `None` agar koi nahi hai.

Niyam:

1. Ant mein file mein **har row ek baar ho, pages ke kram mein**.
2. Pages dheeme hain: ek cut par zyada se zyada ek page dobara maang sakte ho.
3. Subah ek timer poora ho chuka export ek baar aur chalata hai. Wo run koi page na maange aur file ko waisa hi chhode.
