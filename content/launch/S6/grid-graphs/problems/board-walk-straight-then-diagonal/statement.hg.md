`n` rows aur `m` columns ke board par **`E` par utarne ke liye kam se kam moves batao.** Namumkin ho to `-1` print karo.

- `S` start, `E` goal, `#` toota square aur `.` sahi square.
- Move 1, 3, 5, ... par goti **seedha** chalti hai: ek square upar, neeche, left ya right.
- Move 2, 4, 6, ... par wo **tirchha** chalti hai: ek square diagonal me.
- Goti board ke andar rehni chahiye aur toote square par nahi utar sakti. Sirf utarne wala square dekha jaata hai, isliye tirchhi move do toote squares ke beech se nikal sakti hai.
- Har turn me chalna zaroori hai. Square par dobara aa sakte ho.

`fewestMoves(board)` likho (Python aur C me: `fewest_moves`) jo ye number lautaye.
