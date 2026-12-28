Mysuru ke ek dairy booth ko kal ki sale ka ek hi guess nahi chahiye. Use kai stock levels chahiye: ek jo aadhe dinon par poora pade, ek jo das mein se nau din poora pade, aur aise hi. Level ko jitne hisse dinon par poora padna chahiye, wo uska **target** $\tau$ (tau) hai, 0 aur 1 ke beech ka number.

Jis din asli sale $y$ aur stock level $f$ ho, target $\tau$ par loss ye hai:

$$L_\tau(y, f) = \tau \cdot (y - f) \quad \text{if } y \ge f$$

$$L_\tau(y, f) = (1 - \tau) \cdot (f - y) \quad \text{if } y < f$$

Yaani bade target par doodh kam padna, doodh bachne se zyada chubhta hai.

**`stock_report(truth, levels, taus)` likho.** `truth` mein `n` dinon ki sale hai, shape `(n,)`. `levels` ka shape `(n, q)` hai: ek row ek din, ek column ek target. `taus` mein columns ke `q` targets hain. Sab alag hain, par **kisi bhi order** mein aate hain. Teen cheezein return karo:

- har column ka mean loss, shape `(q,)`;
- kitne hisse dinon par har column poora pada, shape `(q,)`: level sale ke **barabar ya zyada** ho;
- **khud ko kaatne wale dinon** ki ginti: row mein kahin bade target ka level chhote target ke level se strictly chhota ho. Ek din ek hi baar gina jaata hai, chahe usme ye kitni baar ho.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
