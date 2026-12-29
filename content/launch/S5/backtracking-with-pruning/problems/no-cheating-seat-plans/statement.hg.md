Hall me theek `m` students ko bithane ke tareeke gino jisme koi do side ya diagonal padosi na hon.

Hall me `c` seats wali `r` rows hain. `#` tooti seat hai aur `.` sahi.

- **Side padosi nahi:** ek hi row ki seats `j` aur `j + 1` dono nahi.
- **Diagonal padosi nahi:** row `i`, seat `j` wale student ke liye row `i + 1`, seat `j - 1` ya `j + 1` khaali.
- **Seedhe peeche** (row `i + 1`, seat `j`) baithna allowed hai.

Students ek jaise maane jaate hain: placement matlab use hui `m` seats ka set.

**Har hall ke placements ki ginti print karo.** `m = 0` par jawab 1; koi placement na ho to 0.

**Row-by-row** bharo; row ka pattern wo number hai jiska bit `j` 1 hai jab seat `j` use ho. Recursive `countRows(i, prev, left)` likho (Python aur C me: `count_rows`): rows `i, i + 1, ..., r - 1` me `left` aur students bithane ke tareeke, jab row `i - 1` ka pattern `prev` hai.

- `left` 0 ho to ye ek placement hai.
- **Capacity prune:** `i` se end tak ki sabse bhari rows bhi `left` students na rakh sakein to 0 (har row ka apna maximum jodo).
- Warna row `i` ka har accha pattern try karo (do padosi bits nahi, tooti seat nahi, zyada se zyada `left` students, `prev` ka diagonal padosi nahi) aur `countRows(i + 1, pattern, left - students in pattern)` jodo.

`countSeatings(hall, m)` likho (Python aur C me: `count_seatings`) jo har row ke acche patterns banaye, capacities nikaale, aur `countRows(0, 0, m)` call kare.
