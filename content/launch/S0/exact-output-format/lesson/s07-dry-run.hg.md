**Udaharan 4: ek date, do format.** Input `5 8 2026` ek din, mahina aur saal hai. Date do baar chhapo: pehle slash ke saath, `5/8/2026`, phir dash ke saath, `5-8-2026`.

Slider follow karo. Har line 5 tukdon se banti hai: value, separator, value, separator, value. In lines me **koi space nahi**, kyunki expected output me nahi hai.

| Iske baad | d | m | y | ab tak output |
|---|---|---|---|---|
| read | 5 | 8 | 2026 | – |
| line 1 | 5 | 8 | 2026 | `5/8/2026` |
| line 2 | 5 | 8 | 2026 | `5/8/2026`, `5-8-2026` |

Dhyaan do ki numbers jaise hain waise chhapte hain: `5`, `05` nahi. Aage zero ke saath chhapna alag format hai, aur wo baad me seekhoge.
