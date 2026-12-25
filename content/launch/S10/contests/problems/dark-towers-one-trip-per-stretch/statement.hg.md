Ek highway par `n` towers hain, `1` se `n` tak numbered. Har tower ka warning lamp ya to chal raha hai (`0`) ya band hai (`1`).

Repair crew ek **lagataar hisse** ke band towers ek hi trip me theek karti hai: ek doosre ke bagal wale band towers ko sirf ek trip chahiye.

Tumhe `q` requests milti hain, kram se:

- `1 i`: tower `i` ka lamp badalta hai: chalta hua band ho jaata hai, band chalne lagta hai.
- `2 l r`: ek crew sirf towers `l` se `r` ki zimmedaar hai. **Is hisse ke saare band lamps theek karne ke liye use kitni trips chahiye?** Jo band hissa is part se bahar tak jaata hai wo ek baar gina jaata hai, aur sirf part ke andar wale towers matter karte hain. Is request se lamps theek nahi hote.

Function `countTrips(lamps, queries)` likho (Python aur C me: `count_trips`) jo type `2` ki saari requests ke jawab lautaye.
