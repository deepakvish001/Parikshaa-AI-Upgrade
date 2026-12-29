`r` rows aur `c` columns ke grid me **`S` se `T` tak ke safar me sabse kam right turns batao.** Agar `T` tak nahi pahunch sakte, to jawab `-1` hai.

- `#` building hai, `.` road wala square, `S` depot aur `T` customer.
- Van ek baar me ek square chalti hai: north, south, east ya west.
- Wo `S` se kisi bhi direction me muh karke shuru hoti hai, to pehla move apni marzi se chuno.
- Har agle move me wo **seedha** ja sakti hai, **left** ya **right** mud sakti hai, aur phir ek square chalti hai. Reverse kabhi nahi.
- Sirf **right turn** gina jaata hai. Turn van ke muh ki direction se naapte hain: north jaati van right mudkar east jaati hai.
- Safar jitna chaho lamba ho sakta hai aur kisi square se ek se zyada baar guzar sakta hai.

`fewestRightTurns(grid)` likho (Python aur C me: `fewest_right_turns`) jo ye number lautaye.
