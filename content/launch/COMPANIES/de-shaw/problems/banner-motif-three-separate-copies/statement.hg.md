Ek darzi ke paas tyohaar ka lamba banner hai. Wo letters ki ek row hai, string `s`, har patch ka ek letter.

Wo patches ke ek block ko banner ka **motif** banana chahta hai. Length `L` ka motif **teen baar aana chahiye, aur teeno copies me koi patch saanjha na ho**:

- pehli copy pehle `L` patches hain,
- aakhri copy aakhri `L` patches hain,
- beech wali copy poori tarah in dono ke beech me ho.

Beech wali copy baaki dono ko chhoo sakti hai, par unke upar nahi chadh sakti.

**Sabse badi possible `L` batao, aur wo sabse left jagah jahan se beech wali copy shuru ho sakti hai** (positions 1 se shuru). Agar koi `L ≥ 1` nahi chalta, to jawab `0 0` hai.

Function `bestMotif(s)` likho (Python aur C me: `best_motif`) jo length aur start lautaye.
