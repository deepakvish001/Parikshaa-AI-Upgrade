Har starting spot ke liye batao ki token game me kaun jeet force kar sakta hai.

- `n` spots aur `m` one-way paths. Do players ek token share karte hain.
- Ek turn token ko wahan se shuru hone wale ek path par le jaata hai. Jiske paas path nahi wo haarta hai.
- Kuch spots par **bell** hai. Player token ko **bell spot par** le jaaye to wahi **dobara chalta** hai. Warna baari doosre ki.
- Har player jeetna chahta hai; na ho sake to game hamesha chalta rakhna.

**Har start spot ke liye pehle chalne wale ka result do**: `W` (jeet force kar sakta hai), `L` (doosra force kar sakta hai), ya `D` (koi nahi, game hamesha chal sakta hai).

Starting spot par bell ho tab bhi extra turn nahi milta.

Function `judgeSpots(n, bell, paths)` likho (Python aur C me: `judge_spots`) jo results ki string lautaye.
