School office templates se letters banata hai. **Blank** in mein se ek hota hai:

- `{name}`
- `{name:default}`

Yahan `name` ek ya zyada chhote letters `a` se `z` hain, aur `default` koi bhi text hai jisme `{` ya `}` na ho, khaali bhi ho sakta hai. Braces ka koi aur use, jaise `{Name}`, `{}` ya akela `{`, saada text hai.

Har blank aise bharta hai:

1. Office ko `name` ki value pata ho to blank wo value ban jaata hai, value khaali ho tab bhi.
2. Warna, blank mein `:` ho to wo apna default ban jaata hai.
3. Warna wo jaisa likha hai waisa hi rehta hai, aur **missing** gina jaata hai.

Value jaisi hai waisi daali jaati hai: value ya default ke andar ke braces ya blanks **dobara nahi** bhare jaate.

**Function `fill(line, values)` likho.** `values` ek dictionary hai. Tuple `(new_line, missing)` return karo, jahan `missing` is line ke un blanks ki ginti hai jo reh gaye.

Function ke aas paas ka program data padhta hai, har nayi line square brackets mein print karta hai, phir kul missing blanks.
