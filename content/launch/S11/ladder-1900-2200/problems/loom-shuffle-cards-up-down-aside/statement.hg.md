Studio ke ek border loom me `t` threads aur `t` holes hain, dono `1` se numbered. Shuru me thread `i` hole `i` me hai.

Weaver ke paas `n` shuffle cards ki gaddi hai. Card `j` ek list `p` hai jisme `t` alag alag holes hain. Cards `1, 2, ..., n` ke kram me liye jaate hain, aur har card theek teen me se ek tareeke se use hota hai:

- **up**: hole `h` wala thread hole `p[h]` me jaata hai, har `h` ke liye ek saath;
- **down**: ulta, hole `p[h]` wala thread hole `h` me jaata hai;
- **aside**: kuch nahi hilta.

Ant me thread `i` hole `goal[i]` me hona chahiye.

**Sabse kam kitne cards up ya down use karne padenge, aur itne kam cards wale kitne tareeke hain.** Do tareeke alag hain agar kisi card ke saath alag bartaav hua ho, chahe wo card up aur down me ek hi kaam karta ho.

Function `fewestCards(goal, cards)` likho (Python aur C me: `fewest_cards`). Ye dono numbers lautata hai, ya goal namumkin ho to `-1` aur `0`.
