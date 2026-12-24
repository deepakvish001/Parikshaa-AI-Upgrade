Ek board me `r` rows aur `c` columns hain. Tumhe ek token square `S` se square `T` tak le jaana hai. Token ke paas hamesha teen me se ek **style** hota hai:

- `W`: ek square upar, neeche, left ya right. Shuruaat isi style se hoti hai.
- `D`: ek square tirchha.
- `H`: chess ke ghode jaisa, 2 square ek taraf aur 1 square side me. Beech me kuch bhi ho, wo kood jaata hai.

`W`, `D` ya `H` mark wala square tumhara style badalta hai: **us par utarte hi tumhe wo style lena padta hai**, aur agle marked square par utarne tak wahi rehta hai. `.`, `S` aur `T` par style nahi badalta. Wall `#` par ya board ke bahar kabhi nahi utar sakte.

**`T` par utarne ke liye sabse kam moves batao,** style koi bhi ho. Agar ye ho hi nahi sakta, to jawab `-1` hai.

Function `fewestMoves(board)` likho (Python aur C me: `fewest_moves`) jo ye number lautaye.
