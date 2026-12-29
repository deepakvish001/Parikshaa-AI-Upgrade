Ek kaagaz ki dates aur numbers ko ek saaf form mein badlo, aur jahan matlab tay na ho wahan `None` do.

Customs broker ko duniya bhar se kaagaz milte hain. `03/04/2026` ek supplier ke liye teen April hai, doosre ke liye chaar March. `12,500` saadhe baarah bhi ho sakta hai.

Ek kaagaz ka **ek hi likhne wala** hota hai, jiski dates ke liye ek aadat hai aur numbers ke liye ek.

**`read_paper(dates, numbers, received)` likho.** `received` wo din hai jab kaagaz aaya.

**Dates.** Date mein teen hisse hain aur unke beech ek `/`, `-` ya `.`.

- Pehle hisse mein chaar digits hon to wo hamesha year, month, day hai.
- Warna year aakhir mein hai, chaar digits ka ya do ka jinka matlab 20xx hai. Aadat batati hai ki day pehle hai ya month.
- Aadat **possible** tab hai jab us se kaagaz ki har date asli date ho aur koi bhi `received` ke baad na ho.

**Numbers.** Ek aadat mein fraction se pehle `.` aur groups ke beech `,` hota hai, doosri mein fraction se pehle `,` aur groups ke beech `.`.

- Groups hona zaroori nahi; hon to pehle mein 1 se 3 digits aur aage har ek mein theek 3.
- Fraction bhi zaroori nahi, aur usme 1 se 3 digits hote hain.
- Aadat possible tab hai jab kaagaz ka har number us se padha ja sake.

Value wahan do jahan **saari possible aadatein ek hi value dein**, warna `None`. Koi aadat possible na ho to poori list `None` hai.

Ek dict **return karo** jisme `dates` ho (har ek `YYYY-MM-DD`) aur `numbers` (har ek **hazaarve hisson** mein, whole number), diye hue kram mein.
