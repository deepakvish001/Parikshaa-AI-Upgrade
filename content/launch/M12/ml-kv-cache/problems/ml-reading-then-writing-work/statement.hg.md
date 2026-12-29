Generate karte hue KV cache ke saath aur bina kitne tokens process hote hain aur kitne attention scores bante hain, gino.

Model ko `P` tokens ka prompt milta hai aur `G` naye tokens likhne hain. Jab `n` tokens saath guzarte hain, token `i` khud ko aur pehle wale har token ko dekhta hai, to har pair $j \le i$ ka ek **attention score** banta hai.

**Notes (KV cache) ke saath.** Pehle poora prompt ek baar guzarta hai (**prefill**), aur isi se pehla naya token milta hai. Uske baad har **decode** step sirf sabse naya token guzaarta hai, jo pehle wale sab (unke notes rakhe hain) aur khud ko dekhta hai, aur ek aur naya token deta hai. Aakhri naya token kabhi nahi guzaara jaata.

**Bina notes.** Har naye token ke liye ab tak sab kuch (prompt aur likhe naye tokens) shuru se dobara guzarta hai, aur saare scores dobara bante hain.

Chhota example: `P = 2`, `G = 2`. Notes ke saath 2 tokens guzar kar 1 + 2 = 3 scores, phir 1 token 3 scores: 3 tokens, 6 scores. Bina notes 2 tokens phir 3 tokens: 5 tokens, 3 + 6 = 9 scores.

**`count_work(P, G)` likho.** `P` aur `G` same length `q` ke 1-D `int64` arrays hain, har request ki ek jagah. `(q, 4)` shape ka integer array return karo, columns

1. tokens passed with notes, 2. tokens passed without notes,
3. scores made with notes, 4. scores made without notes.

Ek head wali ek layer gino. Numbers **exact** hon; har answer, aur har answer ka chhe guna, `int64` me aata hai. Function ke aas paas ka program requests padhta hai aur table print karta hai.
