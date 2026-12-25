Ek one-way metro deewar par bani hai. Shuru me usme do stations aur ek track hai: `1 → 2`. Baad ka har station drawing ki **right side** par judta hai.

**Right edge** wo route hai jo `1` se `2` tak sabse right me jaata hai. Shuru me wo `1, 2` hai. Step `i` me (`i = 1, 2, ..., n`) naya station `i + 2` do tracks ke saath khulta hai, `a_i → i + 2` aur `i + 2 → b_i`. Yahan `a_i` aur `b_i` us samay right edge par hain, aur us par `a_i`, `b_i` se pehle aata hai. Naya station sabke right me hai, to right edge ab `a_i, i + 2, b_i` se hokar jaata hai. `a_i` aur `b_i` ke beech ke stations right edge se hamesha ke liye hat jaate hain, par wo aur unke tracks khule rehte hain.

Naye station `i + 2` ke roz `w_i` passengers hain. Stations `1` aur `2` ke koi nahi. Do stations **unrelated** hain agar kisi bhi direction me ek se doosre tak koi route nahi jaata.

**Har naye station ke liye un saare stations ke passengers ka total batao jo final metro me usse unrelated hain.**

Function `unrelatedPassengers(n, steps)` likho (Python aur C me: `unrelated_passengers`) jo `n` totals lautaye.
