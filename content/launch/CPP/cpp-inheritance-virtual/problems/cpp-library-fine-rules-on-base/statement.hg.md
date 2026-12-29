Library ke teen fine rules likho, har ek apna fine apne parent ke `fine` se nikaale.

Class `LoanRule` likhi hui hai: `fine(days)` hai `rate * days` (har kitaab ka apna roz ka `rate` hai), aur `bill(days)` fine zero se upar ho to `5` ka paper charge jodta hai.

Har rule ka constructor parent jaisa hi ho:

- `ChildRule` (`LoanRule` ka child): `LoanRule` fine ka aadha, neeche round karke.
- `RareRule` (`LoanRule` ka child): `days` zero se upar ho to `LoanRule` fine plus `40`, warna `0`.
- `AtlasRule` (`RareRule` ka child): `RareRule` fine ka do guna.

Program saare rules ko `LoanRule` pointers mein rakhta hai.
