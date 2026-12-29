Ek state apni welfare schemes ke liye helpline chalata hai. Operator caller ka sawaal type karta hai, aur search sarkari circulars mein dhoondhta hai. Aaj wo sirf ginta hai ki type kiye hue words kitni baar aaye. Ek operator kehti hai, "Kuch bhi poocho, wahi lamba general circular aata hai, kyunki usme *scheme* chaalis baar likha hai."

**`search(circulars, question, k)` likho.** Har circular ek dict hai jisme `id`, `subject` aur `text` hain. Sawaal ka har **alag** word lo:

- uska **weight** `n // h` hai, jahan `n` circulars ki ginti hai aur `h` ye ki unme se kitno mein wo word hai, subject mein ya text mein. Jo word kisi circular mein nahi, wo kuch nahi deta;
- circular ko `weight` guna ye number milta hai: uske **text** mein word kitni baar hai, par 3 se zyada kabhi nahi, plus 2 agar uske **subject** mein wo word hai.

Circular ka score saare words ka jod hai. Sabse achhe `k` circulars ki IDs return karo, sabse bada score pehle; score barabar ho to chhoti ID (text ki tarah) pehle. Score 0 wala circular kabhi nahi dikhta, isliye list chhoti ho sakti hai.

Starter mein `words(text)` diya hai: text ke words chhote letters mein, aas paas ke nishaan hata kar. Sirf poore words gine jaate hain: `pension` `pensioner` mein nahi hai. Function ke aas paas ka program cases padhta hai aur tumhari list print karta hai.
