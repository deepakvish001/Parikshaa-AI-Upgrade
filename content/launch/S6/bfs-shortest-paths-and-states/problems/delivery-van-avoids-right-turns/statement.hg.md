Ek shehar `r` rows aur `c` columns ka grid hai. `#` building hai, `.` road wala square, `S` courier depot aur `T` customer. Delivery van ek baar me ek square chalti hai: north, south, east ya west.

Van `S` se kisi bhi direction me muh karke shuru hoti hai, to pehla move apni marzi se chuno. Har agle move me wo **seedha** ja sakti hai, **left** mud sakti hai ya **right** mud sakti hai, aur phir ek square chalti hai. Wo kabhi reverse nahi kar sakti (ek move me U-turn nahi). Left aur seedha muft hain, par har **right turn** par signal par rukna padta hai. Turn van ke muh ki direction se naapa jaata hai: north jaati van right mudkar east jaati hai.

**`S` se `T` tak ke safar me sabse kam right turns batao.** Safar jitna chaho lamba ho sakta hai aur kisi square se ek se zyada baar guzar sakta hai. Agar `T` tak nahi pahunch sakte, to jawab `-1` hai.

Function `fewestRightTurns(grid)` likho (Python aur C me: `fewest_right_turns`) jo ye number lautaye.
