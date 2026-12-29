**Har sawaal `l r` ke liye din `l` se `r` tak kaam karne wale recruit ke kul coins batao.** `n` din hain; din `i` ka level `aim[i]` aur step `step[i]`.

Recruit din `l, l + 1, ..., r` kaam karta hai aur himmat `0` se shuru karta hai. Har din himmat us din ke level ki taraf zyada se zyada step jitni chalti hai:

- `aim[i]` se kam ho to `step[i]` badhti hai, `aim[i]` par ruk jaati hai;
- `aim[i]` se zyada ho to `step[i]` ghatti hai, `aim[i]` par ruk jaati hai;
- `aim[i]` ke barabar ho to wahi rehti hai.

Har shaam us din ke **baad** ki himmat jitne coins milte hain. `q` sawaal independent hain.

`totalWages(aim, step, questions)` likho (Python aur C me: `total_wages`) jo kram se jawab lautaye.
