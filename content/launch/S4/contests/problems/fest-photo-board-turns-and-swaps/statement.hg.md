**Saare changes ke baad board batao.** Function `finalBoard(board, kind, x, y)` likho (Python aur C me: `final_board`) jo uski rows upar se neeche lautaye. Change `i` ka type `kind[i]` hai, numbers `x[i]`, `y[i]`; `T` ke liye dono `0`.

Board me `R` rows aur `C` columns me lowercase letters hain. `q` changes ek ke baad ek:

- `T`: poore board ko **clockwise** quarter turn ghumao. `R` rows aur `C` columns ban jaate hain `C` rows aur `R` columns.
- `R x y`: row `x` aur row `y` swap.
- `C x y`: column `x` aur column `y` swap.

Rows upar se aur columns left se, dono `1` se, **us waqt ke board ke hisaab se** numbered hain. `x` aur `y` barabar hon to kuch nahi badalta.
