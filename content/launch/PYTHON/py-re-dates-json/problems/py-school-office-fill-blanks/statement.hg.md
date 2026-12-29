Letter template ke blanks bharo. **Blank** inme se ek hota hai:

- `{name}`
- `{name:default}`

Yahan `name` ek ya zyada chhote letters `a` se `z` hain, aur `default` koi bhi text hai jisme `{` ya `}` na ho, khaali bhi ho sakta hai. Braces ka koi aur use, jaise `{Name}`, `{}` ya akela `{`, saada text hai.

Har blank aise bharta hai:

1. `name` ki value pata ho to blank wo value ban jaata hai, value khaali ho tab bhi.
2. Warna, blank me `:` ho to wo apna default ban jaata hai.
3. Warna wo jaisa likha hai waisa hi rehta hai, aur **missing** gina jaata hai.

Value jaisi hai waisi daali jaati hai: value ya default ke andar ke braces ya blanks **dobara nahi** bhare jaate.

**Function `fill(line, values)` likho.** `values` ek dictionary hai. **Tuple return karo** `(new_line, missing)`, jahan `missing` is line ke un blanks ki ginti hai jo reh gaye.

Function ke aas paas ka program har nayi line square brackets me print karta hai, phir kul missing blanks.
