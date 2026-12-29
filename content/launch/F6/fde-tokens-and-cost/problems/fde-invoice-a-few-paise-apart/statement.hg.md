**`invoice` mein galti dhoondo aur use theek karo**: uske totals vendor ke invoice se kuch paise alag aate hain.

**Customer ne kya dekha.** Tuition company paisa dene se pehle model vendor ka invoice apni sheet se milati hai. January mein sheet 41 paise upar thi, February mein 17 paise neeche, utne hi tokens par. Program chalta hai.

**`invoice(rows, tax)` ko** vendor ke rules maanne chahiye. Har row ek ghante ka usage hai: `model`, `kind` (`"input"`, `"cached"` ya `"output"`), `tokens`, aur `price`, jo `"0.0225"` jaisa text hai: **1,000 tokens ke rupaye**, point ke baad chhe jagah tak. `tax` bhi text hai: percent, jaise `"18"` ya `"12.5"`.

1. Jin rows ka `model`, `kind` aur `price` ek ho, wo invoice ki **ek line** banti hain. Mahine ke beech price badle to do lines banti hain. Lines usi kram mein hain jisme wo pehli baar aati hain. Wahi price hamesha ek hi tarah likha hota hai.
2. Line ka `amount` uske saare tokens guna price hai, sabse paas ke paise tak round kiya hua; theek aadha paisa **upar** jaata hai.
3. Tax round ki hui lines ke jod par lagta hai, aur usi tarah ek baar round hota hai. `total` wo jod plus tax hai.

**Dict return karo** jisme `lines` (har ek mein `model`, `kind`, `price`, `tokens`, `amount`), `tax` aur `total` hon. Saare amounts rupaye mein text hain, point ke baad theek do jagah: `"0.05"`, `"1204.50"`.
