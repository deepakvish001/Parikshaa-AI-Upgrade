Library ki har kitaab ka ek fine rule hai jiska apna roz ka `rate` hai. Class `LoanRule` likhi hui hai: `fine(days)` hai `rate * days`, aur `bill(days)` fine zero se upar ho to `5` ka paper charge jodta hai.

**Teen rules likho**, har ek apne parent ka `fine` use kare aur parent jaisa hi constructor rakhe:

- `ChildRule` (`LoanRule` ka child): `LoanRule` fine ka aadha, neeche round karke.
- `RareRule` (`LoanRule` ka child): `days` zero se upar ho to `LoanRule` fine plus `40`, warna `0`.
- `AtlasRule` (`RareRule` ka child): `RareRule` fine ka do guna.

Program saare rules ko `LoanRule` pointers mein rakhta hai.
