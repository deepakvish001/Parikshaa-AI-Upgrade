Alag-alag **targets** ke liye rakhe stock levels ko parkho: target $\tau$ (tau), 0 aur 1 ke beech, wo hissa hai jitne dinon ke liye level kaafi hona chahiye.

Asli sale $y$ aur stock level $f$ wale din par target $\tau$ ka loss hai

$$L_\tau(y, f) = \tau \cdot (y - f) \quad \text{if } y \ge f$$

$$L_\tau(y, f) = (1 - \tau) \cdot (f - y) \quad \text{if } y < f$$

**`stock_report(truth, levels, taus)` likho.** `truth` mein `n` dinon ki sales hain, shape `(n,)`. `levels` ka shape `(n, q)` hai: har din ki ek row, har target ka ek column. `taus` mein columns ke `q` targets hain, sab alag, **kisi bhi kram mein**. **Teen cheezein return karo:**

- har column ka mean loss, shape `(q,)`;
- kitne hisse dinon mein har column kaafi tha, shape `(q,)`: level sale ke **barabar ya zyada**;
- **khud ko kaatne wale dinon** ki ginti: row mein kahin bade target ka level chhote target se strictly chhota ho. Din ek hi baar gina jaata hai, chahe aisa kitni baar ho.

Inputs mat badalna.
