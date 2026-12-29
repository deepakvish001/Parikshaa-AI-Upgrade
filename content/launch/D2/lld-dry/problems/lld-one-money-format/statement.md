**Write the class `RupeeFormat` and change `Labels`**, so that every price label is made by the one format it was given.

Today `Labels` builds the text itself in four methods, and each method rounds in its own way. The shop now wants the same form on every label, and it wants to choose that form.

The interface `MoneyFormat` is given. Its one method, `text(paise, parts)`, returns the label for the amount `paise / parts`, where the amount is counted in paise. So `text(1000, 3)` is the label for one third of 1000 paise.

- `RupeeFormat()` is a `MoneyFormat`. It rounds the amount to the nearest whole paisa, and an exact half goes up. It writes `Rs`, a space, the rupees, a dot and always two digits of paise: `Rs 3.33`, `Rs 25.05`, `Rs 0.40`.
- `Labels(format)` makes the labels with this format:
  - `shelf(paise)`: the price of one piece.
  - `pack(paise, pieces)`: the price of `pieces` pieces that cost `paise` each.
  - `each(paise, pieces)`: the price of one piece when a pack of `pieces` pieces costs `paise`.
  - `sale(paise, percent)`: what is left of `paise` after `percent` % is taken off.

**Only the format rounds.** `Labels` hands over the exact amount as `paise` and `parts`; it must not round first.

The program around your classes has a format of its own, `WholeRupees`. It rounds up to a full rupee and writes, for example, `26/-`. It gives it to `Labels` in the same way.
