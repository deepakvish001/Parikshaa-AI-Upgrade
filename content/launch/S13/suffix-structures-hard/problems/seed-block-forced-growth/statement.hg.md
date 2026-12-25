Ek laboratory ke paas perfect crystal ki layers ka kram hai: `n` lowercase letters ki string `s`. **Block** koi bhi pattern hai jo `s` me lagataar layers ke roop me aata hai.

Growth bath me block apne aap badhta hai, do rules se:

- agar `s` me block ki har jagah ke theek baad ek layer hai, aur un sab jagah us layer ka type same hai, to block ke ant me ye layer jud jaati hai;
- agar `s` me block ki har jagah ke theek pehle ek layer hai, aur un sab jagah us layer ka type same hai, to block ke shuru me ye layer jud jaati hai.

Rules baar-baar lagte hain, jab tak dono me se koi kaam na kare. Kram se final block nahi badalta.

Tumhe `q` seeds milte hain. Seed `(l, r)` block `s[l..r]` hai. **Har seed ke liye uske final block ki length batao, aur ye bhi ki kitne alag blocks (seed khud bhi) badhkar usi final block tak pahunchte hain.**

Function `growSeeds(s, seeds)` likho (Python aur C me: `grow_seeds`) jo har seed ke liye dono numbers lautaye.
