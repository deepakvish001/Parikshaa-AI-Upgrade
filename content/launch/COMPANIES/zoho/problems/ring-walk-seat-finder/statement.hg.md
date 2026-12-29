`R` rows aur `C` columns ke grid ko `1` se `R × C` tak **ring by ring** number kiya jaata hai, bahar se andar. **`q` numbers `k` me se har ek ki seat ki row aur column batao.** Rows aur columns 1 se.

- Ring 1 bahari border hai. Ring 2 ring 1 hatane ke baad bache hisse ka border, aur aage.
- Har ring apni **top-left** seat se shuru hoti hai.
- Rings 1, 3, 5, ... **clockwise**: pehle right.
- Rings 2, 4, 6, ... **anticlockwise**: pehle neeche.
- Ek akeli row wali ring left se right; akela column upar se neeche.
- Agli ring agle number se shuru hoti hai.

Function `findSeat(R, C, k)` likho (Python aur C me: `find_seat`).
