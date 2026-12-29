Tumhe string `s` di gayi hai (banner, har patch ka ek letter). Sabse lamba block dhoondho jo **teen baar aaye, aur copies me koi patch saanjha na ho**.

Length `L` ke liye:

- pehli copy pehle `L` patches hain,
- aakhri copy aakhri `L` patches hain,
- beech wali copy poori tarah in dono ke beech me ho.

Beech wali copy baaki dono ko chhoo sakti hai, par overlap nahi kar sakti.

**Sabse badi possible `L` batao, aur wo sabse left jagah jahan se beech wali copy shuru ho sakti hai** (positions 1 se shuru). Agar koi `L ≥ 1` nahi chalta, to jawab `0 0` hai.

Function `bestMotif(s)` likho (Python aur C me: `best_motif`) jo length aur start lautaye.
