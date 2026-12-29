**`Report` class aur uspar bani do reports, `TotalReport` aur `TopReport`, likho**, taaki wo kisi bhi storage driver par chalein, us par bhi jo bahut kam kar sakta hai.

Diye hue hain `Row` jisme `day`, `item` aur `amount` hain, aur `Driver` interface:

- `save(row)` aur `readAll()`, jo saari rows save hone ke kram mein deta hai: ye har driver kar sakta hai.
- `can(skill)`: driver ke paas skill `days` ya `sum` hai ya nahi. **Wo baad mein koi skill seekh sakta hai.**
- `readDays(from, to)`: in dinon ki rows, save hone ke kram mein. Sirf us driver ke liye jo `days` kar sakta hai.
- `sumDays(from, to)`: in dinon ke amounts ka jod. Sirf us driver ke liye jo `sum` kar sakta hai.

`from` aur `to` dono sire gine jaate hain. Driver ke paas ek skill doosri ke bina ho sakti hai. Jo list tumhe milti hai wo driver ki hai: use mat badlo. Skill ke bina call karna error hai.

`Report(driver)` driver ki kami poori karta hai:

- `record(day, item, amount)` ek row save karta hai.
- `rowsBetween(from, to)` in dinon ki rows save hone ke kram mein deta hai. Driver kar sakta ho to `readDays` call karta hai, warna `readAll`.
- `totalBetween(from, to)` amounts ka jod deta hai. Driver kar sakta ho to `sumDays` call karta hai; warna `rowsBetween` ko jodta hai.
- `lines(from, to)` uspar bani reports ke liye chhoda gaya hai.

Dono reports `lines(from, to)` se texts ki list deti hain:

- `TotalReport(driver)`: `now:T` aur `before:B`. `T` maange gaye dinon ka total hai. `B` `from` se theek pehle utne hi dinon ka total hai, 1 se neeche ke din chhodkar. Koi din na bache to `B` `0` hai aur **driver se nahi poochha jaata**. `T` pehle nikalta hai.
- `TopReport(driver, count)`: sabse bade jod wale `count` items, `item:sum` ke roop mein, sabse bada pehle, barabar jod alphabetical kram mein. Items kam hon to texts bhi kam. Wo `rowsBetween` ek baar istemal karta hai.

Drivers program ke apne hain. Wo har read likh lete hain, isliye **har sawaal ke liye ek hi read** karo.

Python mein methods ke naam `read_all`, `read_days`, `sum_days`, `rows_between` aur `total_between` hain, aur `from` aur `to` ko `first` aur `last` kehte hain.
