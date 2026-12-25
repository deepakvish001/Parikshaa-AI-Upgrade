A post office has `k` trays of letters. The postman takes **one letter from each tray in turn**, first tray first, round after round. A tray that has run out is skipped. This gives one long order of all the letters.

The supervisor wants a part of this order. **Write `round_page(trays, skip, take)`.** It returns a list: leave out the first `skip` letters of the order, then give the next `take` letters. If fewer are left, give what is left.

`trays` is a list of iterators, one for each tray. Each gives its letter codes once, from the top. A code is a whole number and **may be `0`**. A tray may be empty.

The program around your function reads the input and prints the list.
