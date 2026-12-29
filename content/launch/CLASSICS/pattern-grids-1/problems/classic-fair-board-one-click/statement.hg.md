Minesweeper jaise board par ek tap lagao. Board ek grid hai: kuch cells me patakha chhupa hai (`*`), aur baaki har cell band aur safe hai (`.`). Player ek band cell (`r`, `c`) par tap karta hai.

Kisi cell ke **padosi** wo 8 tak cells hain jo use side ya kone se chhoote hain.

- Agar tap wale cell me patakha hai, to us par `X` likho. Aur kuch nahi badalta.
- Warna cell khulta hai. Wo apne padosiyon me patakhon ki ginti dikhata hai, `0` se `8`.
- Jab koi khula cell `0` dikhaye, to uske saare padosi bhi isi niyam se khulte hain. Jo cell `1` ya zyada dikhaye wo aage kuch nahi kholta.

**Tap ke baad ka board return karo.** Jo cells kabhi nahi khule wo `.` ya `*` hi rehte hain.

Function `openCell(board, r, c)` likho (Python aur C me: `open_cell`) jo board lautaye (C me wo board ko wahin badalta hai). Rows aur columns `0` se gine jaate hain.
