Kanpur ke boys' hostel ki mess me Ramu kaka rotiyan banaate hain aur unhe ek badi steel ki plate par ek ke upar ek rakhte hain. Nayi roti hamesha **upar** jaati hai, aur ladke rotiyan sirf **upar se** lete hain. Har roti par kuch ghee hai, grams me.

Tumhe `q` commands milte hain, har line par ek:

- `1 x c`: tawe se `c` taaza rotiyon ka ek batch aata hai. Ramu kaka unhe ek ke baad ek plate ke upar rakhte hain, har ek par `x` grams ghee.
- `2`: ek ladka **sabse upar** wali roti leta hai. **Print karo usme kitna ghee hai.** Agar plate khaali hai, to `-1` print karo.
- `3 k v`: Ramu kaka stack uthaate hain aur **neeche ki `k` rotiyon** (wo `k` rotiyan jo sabse der se plate par hain) me se har ek par `v` grams ghee daalte hain. Agar plate par `k` se kam rotiyan hain, to har roti ko `v` grams milta hai. Khaali plate ko kuch nahi milta.

Class `RotiPlate` likho jisme methods `push(x, c)`, `pour(k, v)` aur `serve()` hon (C me: functions `plate_push`, `plate_pour`, `plate_serve`).

Plate par millions rotiyan ho sakti hain, aur unpar ek-ek karke ghee daalna bahut slow hai. Ek roti ka ghee `2^31` paar kar sakta hai: 64-bit integers lo.
