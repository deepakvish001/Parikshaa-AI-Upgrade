Ek dye vat me `m` shades hain, jinke codes `0` se `m-1` hain. Ek stir code `x` ko `(a · x) mod m` bana deta hai, jahan `a` aur `m` ka 1 se bada koi common factor nahi hai. **Shades ke wo loops gino jinki length `T` se zyada nahi hai.**

- Kisi bhi shade se shuru karke stir karte raho. Aakhir kaar shuruaati shade wapas aata hai.
- Tab tak dikhe shades ek **loop** banate hain.
- Loop ki **length** usme alag shades ki ginti hai.
- Har shade theek ek loop me hota hai.

Function `shortLoops(m, a, t)` likho (Python aur C me: `short_loops`) jo ye ginti lautaye.
