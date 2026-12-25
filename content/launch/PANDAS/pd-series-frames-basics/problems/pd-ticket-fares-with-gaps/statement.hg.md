Ek bus conductor din ki sheet CSV `text` mein type karta hai, header `route,tickets,fare` hai. `route` ek route code hai jaise `007` ya `040`. `tickets` poora number hai. `fare` ek ticket ke rupaye hain, par pata na ho to wo khaali chhod deta hai ya `-`, `?` ya `NA` likh deta hai.

**`collect(text)` likho** jo DataFrame return kare, rows usi order mein, columns `route`, `fare` aur `amount`:
- `route` code **bilkul jaisa likha hai**, leading zeros ke saath;
- `fare` ek number, ya pata na ho to missing (`NaN`);
- `amount` = `tickets × fare`, aur fare missing ho to amount bhi missing. Fare `0.00` muft safar hai: wo pata hai.

Program har row ke liye `route fare amount` print karta hai, paise do decimals mein aur missing value `NaN`, phir `TOTAL` aur pata wale amounts ka jod.
