Ek dye vat `m` shades dikha sakta hai, jinke codes `0` se `m-1` hain. Ek stirring machine shade badalti hai: agar vat me code `x` hai, to ek stir ke baad `(a · x) mod m` hota hai. Yahan `a` aur `m` ka 1 se bada koi common factor nahi hai.

Kisi bhi shade se shuru karke stir karte raho. Aakhir kaar shuruaati shade wapas aata hai. Tab tak dikhe shades ek **loop** banate hain, aur uski **length** usme alag shades ki ginti hai. Har shade theek ek loop me hota hai.

Rangrez ko chhote loops pasand hain. **Wo loops gino jinki length `T` se zyada nahi hai.**

Function `shortLoops(m, a, t)` likho (Python aur C me: `short_loops`) jo ye ginti lautaye.
