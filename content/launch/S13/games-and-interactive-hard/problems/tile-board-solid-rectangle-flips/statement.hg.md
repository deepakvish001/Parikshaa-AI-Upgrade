Ek khilaune wala ek board bechta hai jisme tiles ki `h` rows aur `w` columns hain. Har tile ek taraf black aur doosri taraf white hai. Row `1` sabse upar hai aur column `1` left me.

Do khiladi baari baari khelte hain. Ek baari me khiladi tiles ka ek rectangle chunta hai, height aur width `1` se upar kuch bhi. Do baatein zaroori hain:

- Rectangle bhara hua hai: usme uski pehli aur aakhri row aur pehle aur aakhri column ke beech ki har tile aati hai.
- Uske **bottom right corner ki tile black** dikhti hai.

Phir khiladi rectangle ki **saari** tiles palat deta hai: black white ho jaati hain aur white black. Jo khiladi chal nahi sakta, kyunki har tile white hai, wo haarta hai. (Game hamesha khatam hota hai.)

**Un pehli chaalon ko gino jinke baad pehla khiladi pakka jeetta hai**, jab uske baad dono sabse achha khelte hain. Do chaalein alag hain agar unke rectangles alag hain. Agar pehla khiladi jeet hi nahi sakta, to jawab `0` hai.

Function `winningMoves(h, w, board)` likho (Python aur C me: `winning_moves`), jahan `board` me rows strings ki tarah hain. Ye ginti lautata hai.
