Ek friendly cricket match mein scorer ke paas har team ke har ball ke runs hain, order mein. Ek over 6 balls ka hota hai. Kisi team ki innings over ke beech mein ruk sakti hai, aur dono teams alag ginti ki balls khel sakti hain.

Sheet mein har over ki ek line hoti hai, us aakhri over tak jo **kisi bhi** team ne shuru kiya. Jo balls daali hi nahi gayi wo 0 runs ginti hain. Pehle `p` overs powerplay hain.

**`over_sheet(a, b, p)` likho.** `a` aur `b` dtype `int64` ke 1-D arrays hain jo khaali nahi: dono teams ke ball dar ball runs. Ek tuple `(sheet, first, rest)` return karo:

- `sheet`: shape `(overs, 2)` ka 2-D array; row `i` mein over `i + 1` mein team A aur team B ke runs;
- `first`: 2 numbers ka 1-D array, pehle `p` overs mein A aur B ke runs (`p` se kam overs hon to saare overs);
- `rest`: baad ke saare overs ke liye wahi cheez, koi na ho to `0 0`.

`a` ya `b` ko mat badlo. Function ke aas paas ka program cases padhta hai aur results print karta hai.
