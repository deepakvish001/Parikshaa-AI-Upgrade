Ek language model ko `P` tokens ka prompt milta hai aur use `G` naye tokens likhne hain. Jab `n` tokens saath mein model se guzarte hain, to token `i` khud ko aur apne se pehle ke har token ko dekhta hai, isliye har pair $j \le i$ ke liye ek **attention score** banta hai.

**Notes ke saath (KV cache).** Pehle poora prompt ek baar guzarta hai. Ye **prefill** hai, aur isi se pehla naya token mil jaata hai. Uske baad har **decode** step mein sirf sabse naya token guzarta hai, jo apne se pehle ke saare tokens ko (unke notes rakhe hain) aur khud ko dekhta hai, aur ek aur naya token deta hai. Aakhri naya token kabhi nahi guzarta.

**Notes ke bina.** Har naye token ke liye ab tak ka sab kuch (prompt aur saare likhe hue naye tokens) shuru se dobara guzarta hai, aur uske saare scores dobara bante hain.

Ek chhota example: `P = 2`, `G = 2`. Notes ke saath 2 tokens guzarte hain aur 1 + 2 = 3 scores bante hain, phir 1 token 3 scores banata hai: 3 tokens, 6 scores. Notes ke bina pehle 2 aur phir 3 tokens guzarte hain: 5 tokens, 3 + 6 = 9 scores.

**`count_work(P, G)` likho.** `P` aur `G` barabar length `q` ke 1-D `int64` arrays hain, har request ke liye ek jagah. `(q, 4)` shape ka integer array return karo jiske columns hain

1. notes ke saath guzre tokens, 2. notes ke bina guzre tokens,
3. notes ke saath bane scores, 4. notes ke bina bane scores.

Ek layer aur ek head gino. Numbers **exact** hone chahiye; har jawab, aur har jawab ka chhe guna, `int64` mein aa jaata hai. Function ke aas paas ka program requests padhta hai aur table print karta hai.
