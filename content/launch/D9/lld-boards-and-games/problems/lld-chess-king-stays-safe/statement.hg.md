**Chess ke chaar pieces aur ek `Board` likho** jo chaal tabhi hone de jab uske baad chalne wale ka apna king attack mein na ho.

`Squares` aur `Piece` diye hue hain. `reaches(squares, row, col, toRow, toCol)` batata hai ki piece pehle square se doosre tak ja sakta hai ya nahi, king ki baat chhodkar. Tumhara board khud ko `squares` ki jagah deta hai, ise sirf board ke do alag squares ke liye call karta hai, aur doosre square par kaun khada hai ye khud dekhta hai.

- `King(side)`: 8 mein se kisi bhi disha mein ek kadam. Uska `isKing()` true hai.
- `Rook(side)`: row ya column mein; `Bishop(side)`: diagonal par. Beech ka har square khaali hona chahiye.
- `Knight(side)`: ek taraf do square aur doosri taraf ek; wo kood jaata hai.

`Board(size)` khaali hota hai, rows aur columns `0` se `size - 1` tak:

- `isEmpty(row, col)`: true jab wahan koi piece nahi.
- `place(piece, row, col)`: rakha gaya to true; false, bina badlav ke, jab square bahar ya bhara ho, ya jab wo us side ka doosra king ho.
- `move(side, row, col, toRow, toCol)` pehla sahi baithne wala word deta hai:
  - `empty`: pehle square par piece nahi, ya wo bahar hai
  - `not-yours`: piece doosri side ka hai
  - `cannot`: doosra square bahar hai, wahi square hai, uspar `side` ka piece ya koi bhi king hai, ya wahan pahunch nahi
  - `king-open`: `side` ka king attack mein aa jaata; kuch nahi badalta
  - `took` jab koi piece hataya gaya, warna `moved`
- `movesFrom(row, col)`: wo squares jahan us piece ke liye `move` safal hoga, `2.0` jaise text mein (row, dot, column), pehle row phir column ke kram mein. Piece nahi: khaali list.
- `state(side)`: `check` jab uska king attack mein ho aur `safe` jab na ho. Agar side ke paas ek bhi chaal nahi: `mate` aur `stuck`.

King attack mein hai jab doosri side ka koi piece uske square tak pahunchta hai, wo piece bhi jo khud chal nahi sakta. Bina king wali side kabhi attack mein nahi hoti. Board baari yaad nahi rakhta.

Program ka apna piece hai, `Scout`. Python ke naam: `is_king`, `is_empty` aur `moves_from`.
