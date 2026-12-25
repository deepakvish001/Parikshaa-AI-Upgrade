College fest ke liye ek board par photos `R` rows aur `C` columns me lagi hain. Har photo par ek lowercase letter hai.

Phir volunteers ek ke baad ek `q` changes karte hain. Change inme se ek hota hai:

- `T`: poore board ko **clockwise** ek quarter turn ghumao. `R` rows aur `C` columns wale board me ab `C` rows aur `R` columns hote hain.
- `R x y`: row `x` aur row `y` ko swap karo.
- `C x y`: column `x` aur column `y` ko swap karo.

Rows upar se aur columns left se number hote hain, dono `1` se, **us waqt board jaisa hai uske hisaab se**. `x` aur `y` barabar ho sakte hain, tab kuch nahi badalta.

**Saare changes ke baad board batao.**

Function `finalBoard(board, kind, x, y)` likho (Python aur C me: `final_board`) jo uski rows upar se neeche lautaye. Change `i` ka type `kind[i]` hai aur numbers `x[i]`, `y[i]`; `T` ke liye dono numbers `0` hain.
