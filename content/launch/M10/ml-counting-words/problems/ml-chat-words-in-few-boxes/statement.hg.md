Ek chat app ko har minute naye words milte hain: "bhai", "bhaiii", "bhaaai". Word list badhti hi rahegi. Isliye app koi list nahi rakhti. Uske paas `B` numbered boxes hain, aur word ke letters par ek tay hisaab batata hai ki word kis box mein jaayega.

Word ke letters $c_1, c_2, \dots, c_m$ hon (har letter apne ASCII number se, `a` 97 hai) to **hash** $h$ step by step banta hai:

$$h_0 = 3000000019, \qquad h_j = (15485863 \cdot h_{j-1} + c_j) \bmod 2^{32}$$

Aakhri value $h = h_m$ do cheezein deti hai:

- **box**: $h \bmod B$, 0 se $B - 1$ tak;
- **sign**: $-1$ agar $h \ge 2^{31}$, warna $+1$.

Word `a` ka hash 1795223494 hai, isliye `B = 5` par wo box 4 mein sign $+1$ ke saath jaata hai.

Word chat mein jitni baar aata hai, utni baar uska sign us chat ki row mein uske box mein judta hai. Tab ek box ke do words hamesha judte nahi, aksar thoda cancel bhi hote hain.

**`fill_boxes(chats, B)` likho.** `chats` words ki lists ki list hai. Do cheezein return karo: `(len(chats), B)` shape ki whole-number table, aur **clashes** ki ginti: poore case ke alag alag words ke wo jode jo ek hi box mein hain, unke sign kuch bhi hon. Clashes ke liye ek word ek hi baar gina jaata hai, chahe kitni baar likha ho. Ek box mein teen alag words 3 jode banate hain. Khaali chat ki row zeros ki hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
