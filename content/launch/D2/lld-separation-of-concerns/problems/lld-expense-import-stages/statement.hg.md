**Purane kharcha importer ko stages mein baanto**, taaki har kharab row us stage ke saath report ho jisne use mana kiya.

Purana `run` starter mein tumhare hisse mein hai. Wo ek hi loop mein padhta, check karta aur save karta hai, aur sirf `bad` kehta hai.

Diya hua hai `Expense(day, category, amount)`, result `Parsed`, jo `Parsed.good(expense)` ya `Parsed.bad(error)` se banta hai, aur teen interfaces:

- `Check`: `problem(expense)` ek word return karta hai, ya sab theek ho to `""`.
- `ExpenseStore`: `save(expense)` false return karta hai jab store mana kare.
- `Report`: `saved(row, expense)` aur `failed(row, stage, why)`, jahan `row` us row ka number hai.

Likho:

- `RowParser()`: `parse(row)` ek `Parsed` return karta hai. Row mein theek teen words na hon to error `columns` hai, warna pehla ya teesra word sirf digits ka na ho to `number`. Use koi limit nahi pata: day `99` ek number hai.
- `LimitCheck(most)`, ek `Check`: day 1 se 31 mein na ho to `day`, warna amount `0` ya `most` se zyada ho to `amount`.
- `LineReport()`, ek `Report`: `lines()` har fail hui row ke liye `3 parse number` jaisi line return karta hai, kram mein. `summary()` `saved 2 parse 1 check 0 save 0` return karta hai, saved rows aur har stage ki fail hui rows.
- `Importer(parser, check, store, report)`: `run(rows)` rows ko kram mein leta hai, number 1 se. Har row parse hoti hai, phir check, phir save. Jo stage pehle mana kare, wahan importer ek baar `failed` call karta hai, stage `parse`, `check` ya `save` ke saath; `save` ke liye word `refused` hai. Achhi row ke liye wo `saved` call karta hai. Kharab row apne baad ki rows ko kabhi nahi rokti. `run` saved rows ki ginti return karta hai.

Program ke paas apna ek check, ek report aur store bhi hai. Isliye parser limits check na kare, aur importer khud koi niyam na jaane.
