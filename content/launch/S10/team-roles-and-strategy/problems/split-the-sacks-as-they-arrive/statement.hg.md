Meera aur Kabir apni trading team ke liye maal ke bore saaf karte hain. Lots ek ek karke aate hain. Lot `i` poora Meera saaf kare to `a[i]` minute lagenge, aur poora Kabir kare to `b[i]` minute.

Ek lot **kisi bhi fraction** me baanta ja sakta hai: agar Meera lot `i` ka hissa `x` le, to uske `x · a[i]` minute lagte hain aur baaki par Kabir ke `(1 − x) · b[i]` minute. Dono ek saath kaam kar sakte hain, ek hi lot ke do hisson par bhi. Har member ka time uske apne hisson ka total hai.

**Har arrival ke baad, sabse chhota time batao jisme dono ab tak aaye saare lots saaf kar sakein.** Har baar naye sire se plan karo: un saare lots ke saath kaam minute `0` se shuru hota hai.

Function `splitTimes(a, b)` likho (Python aur C me: `split_times`). Ye har arrival ke liye time ko lowest terms wale fraction `(p, q)` ke roop me lautata hai. C me unhe arrays `p` aur `q` me likho.
