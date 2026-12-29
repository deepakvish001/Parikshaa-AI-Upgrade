`n` lamps hain, har ek ko `1` se `K` tak ka poora level milta hai; `L(a)` lamp `a` ka level hai. `m` rules `t a b x y` hain, `a` aur `b` do alag lamps:

- `t = 1`: `L(a) + L(b) ≤ x`;
- `t = 2`: `L(a) + L(b) ≥ x`;
- `t = 3`: `L(a) − L(b) ≤ x` (`x` negative bhi ho sakta hai);
- `t = 4`: `L(a) ≥ x` **ya** `L(b) ≤ y`.

Type 1, 2 aur 3 ke rules me `y` `0` hota hai.

**Har lamp ka aisa level batao ki saare rules sahi rahein.** Levels ki list lautao. Koi bhi valid list chalegi. Aisi koi list na ho to khaali list lautao (program `NO` print karta hai).

Function `lampLevels(n, K, rules)` likho (Python aur C me: `lamp_levels`).
