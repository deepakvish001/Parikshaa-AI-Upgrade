Diye gaye random formula se `1` se `n` tak ke numbers baanto, jab tak sab na nikal jaayein koi dobara nahi.

Jo cards abhi nahi nikle wo places `0, 1, ..., left - 1` me rehte hain. Nayi deck me `left = n` hota hai aur place `p` par exercise `p + 1` hoti hai.

App ek number `state` rakhti hai, jo `seed` se shuru hota hai.

- `draw()`: pehle `state = (state × 48271) % 2147483647` karo. Place `p = state % left` lo. `p` wala card jawab hai. Place `left - 1` wala card place `p` par aa jaata hai, aur `left` 1 kam hota hai. Agar ab `left` `0` hai, to deck phir se nayi ho jaati hai. Jawab lautao.
- `restart()`: deck nayi ho jaati hai. `state` **nahi** badalta. Ye kuch nahi lautata.

**Class `WorkoutCards` likho**, constructor `WorkoutCards(n, seed)` aur ye do methods ke saath. `n` bahut bada ho sakta hai. C me naam `cards_new`, `cards_draw` aur `cards_restart` hain.
