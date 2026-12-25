Registan ka ek kila `n` din tak naye pehredaaron ko training deta hai. Din `i` ka drill level `aim[i]` aur step `step[i]` hai. Har recruit himmat `0` se shuru karta hai. Naukri ke har din himmat us din ke level ki taraf badhti hai, zyada se zyada us din ke step jitni:

- `aim[i]` se kam ho to `step[i]` badhti hai, par `aim[i]` par ruk jaati hai;
- `aim[i]` se zyada ho to `step[i]` ghatti hai, par `aim[i]` par ruk jaati hai;
- `aim[i]` ke barabar ho to wahi rehti hai.

Shaam ko recruit ko utne sikke milte hain jitni us din ki drill ke **baad** uski himmat hai.

Tumhe `q` sawaal milte hain. Sawaal `l r` me ek recruit din `l` ki subah himmat `0` ke saath aata hai, din `l, l + 1, ..., r` kaam karta hai, aur phir chala jaata hai. **Har sawaal ke liye batao ki is recruit ko kul kitne sikke milte hain.** Sawaal ek doosre par asar nahi daalte.

Function `totalWages(aim, step, questions)` likho (Python aur C me: `total_wages`) jo sawaalon ke kram me jawab lautaye.
