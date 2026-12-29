Dino ki har range ke liye batao ki ek ke baad ek khele gaye lamp game me kaun jeetta hai.

- `n` flower beds aur `m` one-way paths, har ek chhote bed number se bade par.
- `d` din hain; din `i` ka starting bed `s[i]` hai.
- Din `l..r` ke liye lamp bed `s[l]` se shuru hota hai. Meera aur Kabir baari baari chalte hain, Meera pehle. Ek turn lamp ko ek path par le jaata hai.
- Jiski baari hai use path na mile to lamp agle din ke starting bed par jump karta hai, aur chalna **usi player** ko hai. Jump move nahi hai.
- `l..r` me agla din na ho to wo player haarta hai. Dono sabse achha khelte hain.

**`q` sawaalon `(l, r)` me se har ek ka winner batao.** Function `relayWinners(n, u, v, s, l, r)` likho (Python aur C me: `relay_winners`) jo har sawaal ke liye `1` (Meera) ya `0` (Kabir) wali ek string lautaye.
