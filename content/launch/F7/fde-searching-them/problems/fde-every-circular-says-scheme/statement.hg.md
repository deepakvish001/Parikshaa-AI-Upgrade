Question ke liye sabse achhe circulars return karo, jahan kam milne wale words aam words se zyada gine jaate hain.

Helpline ki search sirf ginti hai ki type kiye hue words kitni baar aaye. Isliye hamesha wahi lamba general circular jeetta hai: usme *scheme* chaalis baar likha hai.

**`search(circulars, question, k)` likho.** Har circular ek dict hai jisme `id`, `subject` aur `text` hain. Question ka har **alag** word lo:

- uska **weight** `n // h` hai: `n` circulars ki ginti hai, `h` ye ki unme se kitno mein wo word hai, subject mein ya text mein. Jo word kisi circular mein nahi, wo kuch nahi deta;
- circular ko `weight` guna ye number milta hai: uske **text** mein word kitni baar hai, par 3 se zyada kabhi nahi, plus 2 agar uske **subject** mein wo word hai.

Circular ka score saare words ka jod hai.

**Sabse achhe `k` circulars ki IDs return karo, sabse bada score pehle**; score barabar ho to chhoti ID (text ki tarah) pehle. Score 0 wala circular kabhi nahi dikhta.

Starter ka `words(text)` words chhote letters mein deta hai, aas paas ke nishaan hata kar. Sirf poore words gine jaate hain: `pension` `pensioner` mein nahi hai.
