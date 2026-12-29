`n` coins me har ek ka `0` se `p - 1` tak ka ek **code** hai, jahan `p` prime hai. `q` lines hain:

- `1 a b r s` rule hai: coin `b` ka code `(r · x + s) mod p` ke barabar hai, jahan `x` coin `a` ka code hai.
- `2 a` coin `a` ka code poochhta hai.

Rule **refuse** hota hai agar codes ka koi bhi choice use pehle accept hue saare rules ke saath nahi maan sakta; baaki har rule accept hota hai. `a` aur `b` ek hi coin bhi ho sakte hain.

**Har rule ke liye accept ho to `1` aur refuse ho to `0` print karo. Har sawaal ke liye coin ka code print karo agar accepted rules ek hi value par majboor karte hain, warna `-1`. Aakhir me saare `n` codes chunne ke tareekon ki ginti print karo jisme har accepted rule sach ho, modulo `1000000007`.**

Function `coinCodes(n, p, notes)` likho (Python aur C me: `coin_codes`) jo ye saare numbers kram se lautaye.
