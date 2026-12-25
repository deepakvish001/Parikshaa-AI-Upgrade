Hostel ke ek floor par duty board hai. Har naam ke saath kuch duty points hain. Board ek dictionary hai, isliye uska ek order hai: uski keys ka order.

**Do functions likho.**

`apply_change(board, change)` ko change words ki list ke roop mein milta hai:
- `["set", name, points]`: `name` ko itne points do. Board par pehle se naam ho to uski jagah wahi rehti hai. Naya naam ant mein jaata hai.
- `["drop", name]`: `name` ko board se hatao. Na ho to kuch mat karo.
- `["last", name]`: `name` ko usi points ke saath ant mein le jao. Na ho to kuch mat karo.

`board_lines(board)` strings ki list return karta hai, board ke order mein har naam ke liye ek, `name=points` ke roop mein.

`points` `int` ban kar aata hai. Functions ke aas paas ka program likha hua hai. Wo har change par `apply_change` call karta hai, aur `show` shabd par tumhari lines spaces se jod kar print karta hai.
