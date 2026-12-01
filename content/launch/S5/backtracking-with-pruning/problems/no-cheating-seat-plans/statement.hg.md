Lucknow ke St. Joseph's School me board exams aaye hain. Har exam hall me `c` seats ki `r` rows hain, aur kuch seats tooti hui hain (`#`). Har hall me theek `m` students baithne chahiye, har achhi seat (`.`) par ek. Invigilator, Mrs. Fernandes, ka nakal ke khilaaf ek rule hai:

- **Side me padosi nahi:** do students ek hi row me ek doosre ke bagal me nahi baith sakte (seats `j` aur `j + 1`).
- **Tirchhe padosi nahi:** row `i`, seat `j` wale student ke liye row `i + 1` me seat `j - 1` ya seat `j + 1` par koi aur student nahi ho sakta.
- Kisi ke **theek peeche** baithna (row `i + 1`, wahi seat `j`) allowed hai: aage wala sir nazar rok deta hai.

Students me fark nahi kiya jaata: ek placement bas use hui `m` seats ka set hai.

**Har hall ke liye, theek `m` students ki aisi placements gino jo rule maanti hain.**

Hall ko **row by row** bharo. Ek row ke students ek pattern banate hain: ek number jiska bit `j` 1 hai jab seat `j` use hui ho. Recursive function `countRows(i, prev, left)` likho (Python aur C me: `count_rows`). Ye ginta hai ki rows `i, i + 1, ..., r - 1` me `left` aur students kitne tareekon se baith sakte hain jab row `i - 1` pattern `prev` use karti hai:

- Agar `left` 0 hai, to sabko seat mil gayi aur baaki rows khaali rehti hain: ye ek placement hai.
- **Capacity prune:** agar `i` se aakhir tak ki sabse bhari ho sakne wali rows bhi `left` students nahi le sakti, to 0 lautao. (Har row ke liye wo sabse zyada students lo jo wo akele le sakti hai; row `i` se aakhir tak ye numbers jodo.)
- Warna row `i` ka har achha pattern try karo: koi do padosi bits nahi, koi tooti seat nahi, `left` se zyada students nahi, aur `prev` ka koi tirchha padosi nahi. `countRows(i + 1, pattern, left - students in pattern)` jo lautata hai wo jodo.

`countSeatings(hall, m)` likho (Python aur C me: `count_seatings`) jo har row ke achhe patterns ki list banata hai, capacities nikalta hai, aur `countRows(0, 0, m)` bulata hai.

Agar koi placement nahi hai, to jawab 0 hai. `m = 0` par jawab 1 hai: khaali hall.
