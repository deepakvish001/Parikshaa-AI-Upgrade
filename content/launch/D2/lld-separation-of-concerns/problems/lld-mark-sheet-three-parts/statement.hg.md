**Purane mark sheet function ko chaar chhoti classes mein baanto**, taaki ek sheet ek se zyada roop mein print ho sake.

Purana function starter mein tumhare hisse mein hai. Wo `asha 70 80 60` jaisi row leta hai, use padhta hai, result nikalta hai aur lambi line banata hai, sab ek hi jagah. Ab school ko chhoti line bhi chahiye. Likho:

- `MarkSheet(name, marks)`: ek student aur marks ki list. Isme hain
  - `name()`,
  - `total()`: marks ka jod,
  - `percent()`: total ko marks ki ginti se divide karke, neeche round karke,
  - `passed()`: true jab **har** mark `33` ya zyada ho.
- `SheetReader()` jisme `read(row)` hai: text ki row ko `MarkSheet` banata hai.
- `LongPrinter()` aur `ShortPrinter()`: dono diye hue interface `SheetPrinter` par chalte hain. Uska ek method `show(sheet)` ek line return karta hai.
  - long: `asha total 210 percent 70 pass`
  - short: `asha 70% pass`
  - Aakhri word `pass` ya `fail` hai.

Program kuch sheets bina reader ke banata hai, apni marks ki list se. Agli sheet ke liye wo wahi list phir istemal karta hai, isliye `MarkSheet` apni copy rakhe.

Program ke paas apna ek printer bhi hai, `BoardPrinter`. Wo tumhari `MarkSheet` se uske numbers poochta hai.

Purana function hata sakte ho.
