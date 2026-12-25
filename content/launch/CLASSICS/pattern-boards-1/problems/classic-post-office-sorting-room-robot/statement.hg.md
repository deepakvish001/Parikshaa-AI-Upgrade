Tyohar ki bheed ke baad post office ka sorting room phate kagaz se bhara hai. Usme kahin ek chhota safai robot khada hai. Room cells ka ek grid hai. Kuch cells khaali hain aur baaki me parcel racks hain. **Tumhe room ka size, racks, robot ka cell ya uski direction kuch pata nahi.**

Robot ko sirf chaar calls se chala sakte ho:

- `robotMove()` ek cell aage badhata hai aur `true` lautata hai. Aage rack ya deewar ho to robot wahin rehta hai aur `false` lautata hai.
- `robotTurnLeft()` aur `robotTurnRight()` robot ko bina hilaye 90 degree ghumate hain.
- `robotClean()` current cell saaf karta hai.

(Python aur C me naam `robot_move`, `robot_turn_left`, `robot_turn_right` aur `robot_clean` hain.)

**Robot jahan-jahan pahunch sakta hai wo har khaali cell saaf karo, aur usi shuruaati cell par usi shuruaati direction me khatam karo.** Robot sirf limited calls kar sakta hai: `20 × R × C + 20`, jahan `R` aur `C` room ki sides hain. Is limit ke baad program `Too many questions` print karke ruk jaata hai.

Function `cleanRoom()` likho (Python aur C me: `clean_room`). Ye kuch nahi lautata. Input wala room starter padhta hai aur result bhi wahi print karta hai.
