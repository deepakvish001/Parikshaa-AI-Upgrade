**`over_sheet(a, b, p)` likho.** `a` aur `b` dtype `int64` ke non-empty 1-D arrays hain: do teams ke ball dar ball runs. Ek over 6 balls ka hai. Ek tuple `(sheet, first, rest)` return karo:

- `sheet`: shape `(overs, 2)` ka 2-D array; row `i` me over `i + 1` me team A aur team B ke runs;
- `first`: 2 numbers ka 1-D array, pehle `p` overs me A aur B ke runs (`p` se kam overs hon to saare);
- `rest`: baad ke saare overs ke liye wahi, koi na ho to `0 0`.

Sheet us aakhri over tak jaati hai jo **kisi bhi** team ne shuru kiya. Innings over ke beech ruk sakti hai aur dono ki length alag ho sakti hai; na daali gayi balls 0 runs ginti hain.

`a` ya `b` ko mat badlo. Function ke aas paas ka program cases padhta hai aur results print karta hai.
