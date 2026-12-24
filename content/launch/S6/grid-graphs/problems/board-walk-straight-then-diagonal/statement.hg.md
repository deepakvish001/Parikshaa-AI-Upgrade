Ek naye board game me `n` rows aur `m` columns ka board hai. `S` start hai, `E` goal hai, `#` toota square hai aur `.` sahi square.

Tumhari goti har turn me chalne ka tareeka badalti hai:

- Move 1, 3, 5, ... par wo **seedha** chalti hai: ek square upar, neeche, left ya right.
- Move 2, 4, 6, ... par wo **tirchha** chalti hai: ek square diagonal me.

Goti board ke andar rehni chahiye aur toote square par nahi utar sakti. Sirf utarne wala square dekha jaata hai, isliye tirchhi move do toote squares ke beech se nikal sakti hai. Har turn me chalna zaroori hai. Kisi square par dobara aa sakte ho.

**`E` par utarne ke liye kam se kam moves batao.** Agar ye namumkin ho to `-1` print karo.

Function `fewestMoves(board)` likho (Python aur C me: `fewest_moves`) jo ye number lautaye.
