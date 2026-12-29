**Har naye station ke liye un saare stations ke passengers ka total batao jo final metro me usse unrelated hain.**

- One-way metro stations `1` aur `2` aur ek track `1 → 2` se shuru hoti hai. Baad ka har station drawing ki **right side** par judta hai.
- **Right edge** `1` se `2` tak sabse right wala route hai. Shuru me wo `1, 2` hai.
- Step `i` me (`i = 1, 2, ..., n`) station `i + 2` do tracks ke saath khulta hai, `a_i → i + 2` aur `i + 2 → b_i`. Yahan `a_i` aur `b_i` us samay right edge par hain, aur us par `a_i`, `b_i` se pehle aata hai.
- Right edge ab `a_i, i + 2, b_i` se hokar jaata hai. `a_i` aur `b_i` ke beech ke stations right edge se hamesha ke liye hat jaate hain, par wo aur unke tracks khule rehte hain.
- Station `i + 2` ke roz `w_i` passengers hain. Stations `1` aur `2` ke koi nahi.
- Do stations **unrelated** hain agar kisi bhi direction me ek se doosre tak koi route nahi jaata.

Function `unrelatedPassengers(n, steps)` likho (Python aur C me: `unrelated_passengers`) jo `n` totals lautaye.
