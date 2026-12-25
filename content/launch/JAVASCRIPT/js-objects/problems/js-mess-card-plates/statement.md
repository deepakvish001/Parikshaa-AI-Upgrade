A mess card holds money under a name chosen by the hostel, for example `lunch` or `snack`. One plate costs `price` rupees.

**Write `makeCard(name, price)`.** It returns an object with:

- a property whose **key is the value of `name`**, starting at `0`: the money on the card,
- `plates`: how many whole plates the money can buy **right now**,
- `refused`: starting at `0`,
- `topup`: writing `card.topup = x` adds `x` to the money if `x > 0`; otherwise the money stays and `refused` goes up by 1.

The program around your function changes the card in two ways: it writes `card.topup = x`, and it also sets the money **directly** with `card[name] = x`. `plates` must be right after both. After every step it prints the money, `plates` and `refused`.
