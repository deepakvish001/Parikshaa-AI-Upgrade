Bus ticket sheet padho aur har route ka paisa nikaalo.

`text` CSV hai, header `route,tickets,fare`. `route` `007` ya `040` jaisa code, `tickets` poora number, `fare` ek ticket ke rupaye. Unknown fare khaali ya `-`, `?` ya `NA` hota hai.

**`collect(text)` likho** jo **DataFrame return kare**, rows usi order me, columns `route`, `fare`, `amount`:
- `route` code **bilkul jaisa likha hai**, leading zeros ke saath;
- `fare` number, ya unknown ho to `NaN`;
- `amount` = `tickets × fare`, fare missing ho to ye bhi missing. Fare `0.00` muft safar hai: wo pata hai.

Program har row ka `route fare amount` print karta hai (do decimals, missing `NaN`), phir `TOTAL` aur pata wale amounts ka jod.
