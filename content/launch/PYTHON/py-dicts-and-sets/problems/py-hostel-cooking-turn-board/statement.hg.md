Naam se duty points wali dictionary ke board par changes lagao, jahan keys ka order matter karta hai.

**Do functions likho.**

`apply_change(board, change)` ko change words ki list ke roop me milta hai:
- `["set", name, points]`: `name` ko itne points do. Board par pehle se naam ho to uski jagah wahi rehti hai. Naya naam ant me jaata hai.
- `["drop", name]`: `name` ko board se hatao. Na ho to kuch mat karo.
- `["last", name]`: `name` ko usi points ke saath ant me le jao. Na ho to kuch mat karo.

`board_lines(board)` strings ki list return karta hai, board ke order me har naam ke liye ek, `name=points` ke roop me.

`points` `int` ban kar aata hai. Program har change par `apply_change` call karta hai, aur `show` shabd par tumhari lines spaces se jod kar print karta hai.
