**Tile rectangles palatne wale game ki jeetne wali pehli chaalein gino.** Board me tiles ki `h` rows aur `w` columns hain, ek taraf black aur doosri taraf white. Row `1` sabse upar, column `1` left me.

Do khiladi baari baari khelte hain. Ek chaal me tiles ka rectangle chuna jaata hai, height aur width `1` se upar kuch bhi:

- Wo bhara hua hai: pehli-aakhri row aur pehle-aakhri column ke beech ki har tile usme hai.
- Uski **bottom right tile black** dikhti hai.

Phir uski **saari** tiles palat di jaati hain: black white aur white black. Jo chal nahi sakta, kyunki har tile white hai, wo haarta hai. (Game hamesha khatam hota hai.)

**Wo pehli chaalein gino jinke baad pehla khiladi pakka jeetta hai**, jab dono best khelein. Rectangles alag to chaalein alag. Pehla khiladi jeet hi na sake to jawab `0`.

`winningMoves(h, w, board)` likho (Python aur C me: `winning_moves`), jahan `board` me rows strings hain. Ye ginti lautata hai.
