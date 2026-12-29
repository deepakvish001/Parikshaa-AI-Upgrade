**Grid par crossing `(0, 0)` se crossing `(h, w)` tak ke wo raaste gino jo crossing `(p, q)` se hokar jaate hain**, modulo `1000000007` (usse divide karne par bacha remainder).

- `(h, w)` shuru se `h` blocks neeche aur `w` blocks daayein hai.
- Ek step me ek block **neeche** ya ek block **daayein**, upar ya baayein kabhi nahi.
- Crossing `(p, q)` shuru ya ant wali bhi ho sakti hai.
- Do raaste alag hain agar kisi step par ek neeche jaata hai aur doosra daayein.

Function `routes(h, w, p, q)` likho jo ye remainder lautaye.
