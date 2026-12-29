Ab tak ki saari rows ki mukhya direction rakho, jab har din ki rows usi raat delete ho jaati hain.

Raat se raat le jaaya jaata hai: ab tak `n` rows, `(d,)` shape ka `mean`, aur `(d, d)` shape ke **centred sums** `S`:

$$S_{ij} = \sum_{r=1}^{n} (x_{ri} - \text{mean}_i)(x_{rj} - \text{mean}_j)$$

$x_{ri}$ row $r$ ka column $i$ hai. Pehle din se pehle `n` 0, `mean` aur `S` zeros.

**`add_day(n, mean, S, day)` likho.** `day` ka shape `(b, d)` hai jisme sirf nayi rows. **Paanch cheezein return karo:** naya `n`, `mean` aur `S`, bilkul jaise ab tak ki saari rows saath use hui hon, aur phir

- `share`: naye `S` ka sabse bada eigenvalue bhaag uske diagonal ka jod;
- `direction`: uska length 1 wala eigenvector. Do signs mein se wo lo jisme sabse bade absolute value wali entry positive ho (`0.000000001` ke andar tie mein pehli aisi entry).

Naye `S` ka diagonal jod `0.0000001` se kam ho to saari rows barabar hain: `share` 0 aur zeros ki `direction` do. Kisi din 0 rows ho sakti hain; tab `n`, `mean`, `S` wahi. Pehle din mein hamesha row hoti hai. Inputs mat badalna.
