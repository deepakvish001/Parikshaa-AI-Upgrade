Planetarium ke projector me `n` filters ek line me hain. Filter `i` ka colour code `a[i]` hai. Kuch filters ko stack karne par jo rang banta hai wo unke codes ka **XOR** hai. Koi filter na lagao to rang `0` hai.

**Rack** matlab padosi filters ka block `l, l+1, ..., r`. Ek rack ke saath uske filters ka **koi bhi subset** stack kar sakte ho. Rack ki **variety** wo **alag alag** rang hain jo wo de sakta hai, unki ginti. Do subsets jo same code dein, ek hi baar gine jaate hain.

**Sabhi `n·(n+1)/2` racks ki varieties ka sum nikalo**, modulo `1000000007`.

Function `totalColours(a)` likho (Python aur C me: `total_colours`) jo ye value lautaye.
