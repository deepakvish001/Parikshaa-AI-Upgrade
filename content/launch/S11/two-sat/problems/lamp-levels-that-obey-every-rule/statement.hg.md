Ek stage crew ko `n` lamps set karne hain. Har lamp ko `1` se `K` tak ka ek poora level milta hai. Lamp `a` ke level ko `L(a)` likhte hain.

Lighting plan me `m` rules hain. Har rule paanch numbers `t a b x y` hai, jisme `a` aur `b` do alag lamps hain:

- `t = 1`: `L(a) + L(b) ≤ x` (ek circuit hai, overload mat karo);
- `t = 2`: `L(a) + L(b) ≥ x` (us kone me kaafi roshni chahiye);
- `t = 3`: `L(a) − L(b) ≤ x` (lamp `a`, lamp `b` se isse zyada tez nahi ho sakta; `x` negative bhi ho sakta hai);
- `t = 4`: `L(a) ≥ x` **ya** `L(b) ≤ y`.

Type 1, 2 aur 3 ke rules me `y` `0` hota hai.

**Har lamp ka aisa level batao ki saare rules sahi rahein.** Levels ki list lautao. Koi bhi valid list chalegi. Agar aisi koi list nahi hai, to khaali list lautao (program `NO` print karta hai).

Function `lampLevels(n, K, rules)` likho (Python aur C me: `lamp_levels`).
