**Chalte hue `Board` ko badhao taaki wo kisi bhi tarah ka piece le aur moves undo aur redo kar sake**, aur naya piece `Camel` likho. Tumhare editor ka code `Elephant` aur `Horse` ke saath pehle se khelta hai, par unke niyam board ke andar hain.

Do interfaces diye hue hain. `Squares` mein `isFree(row, col)` hai. `Piece` mein ye hain:

- `letter()`: ek chhota letter.
- `reaches(squares, fromRow, fromCol, toRow, toCol)`: kya ye piece wahan ja sakta hai. Dono squares hamesha alag hote hain. Target par kaun khada hai, ye piece nahi poochta.
- `after(fromRow, fromCol, toRow, toCol)`: ye move hone ke baad target par jo piece khada hoga. Zyadatar pieces khud ko hi return karte hain.

Pieces:

- `Elephant()`, letter `e`: row ya column mein kitni bhi door, jab beech ke saare squares khaali hon.
- `Horse()`, letter `h`: ek taraf do squares aur aade ek square, kisi ke bhi upar se.
- `Camel()`, naya, letter `c`: 8 dishaon mein kisi mein bhi ek square. **Zindagi mein ek baar** wo iski jagah row ya column mein theek teen squares kood sakta hai, kisi ke bhi upar se.

`Board(size)` ek `Squares` hai, shuru mein khaali, rows aur columns 0 se. White pehle chalta hai, phir dono sides baari baari.

- `place(row, col, side, piece)` piece rakhta hai; square bhara ho to `false`. Saare pieces pehle move se pehle rakhe jaate hain.
- `at(row, col)` piece ka letter deta hai, white ke liye capital, ya `.` jab khaali ho.
- `move(fromRow, fromCol, toRow, toCol)` pehla word deta hai jo sahi baithe: `empty` (wahan piece nahi), `turn` (doosri side ka piece), `own` (target par tumhari hi side ka piece, wahi square bhi), `no` (piece wahan nahi ja sakta). Warna move ho jaata hai: `took` jab koi piece liya gaya, nahi to `ok`.
- `undo()`, naya, aakhri move wapas leta hai, `redo()`, naya, aakhri undo kiya move phir se karta hai. Jab koi na ho to `false` dete hain. **Sab kuch** pehle jaisa hota hai: squares, baari, liye gaye pieces aur camel ki koodh. Hua move saare redo khatam karta hai; refuse hua nahi.
- `taken(side)`, naya: is side ne jo pieces liye unke letters, kram mein.

Program ke paas apna ek piece hai, `Runner`, jo thak jaata hai.

Python mein pehle method ka naam `is_free` hai.
