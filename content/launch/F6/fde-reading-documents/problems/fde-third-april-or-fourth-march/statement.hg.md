Ek customs broker duniya bhar ke suppliers ke kaagaz file karta hai. Ek supplier `03/04/2026` se teen April batata hai, doosra chaar March. Ek ke liye `12,500` baarah hazaar paanch sau kilogram hai, doosre ke liye saadhe baarah. Model ne nishaan sahi padhe, program ne unka matlab guess kiya, aur galat date ke liye broker ko fine bharna pada.

Ek kaagaz ka **ek hi likhne wala** hota hai, aur dates ke liye uski ek aadat hoti hai, numbers ke liye ek. Kaagaz ki saari dates milkar date ki aadat tay karti hain, aur saare numbers number ki aadat.

**`read_paper(dates, numbers, received)` likho.** Aisa dict return karo jisme `dates` ho (har ek `YYYY-MM-DD`) aur `numbers` (har ek **hazaarve hisson** mein, whole number), diye hue kram mein.

**Dates.** Date mein teen hisse hain aur unke beech ek `/`, `-` ya `.`. Pehle hisse mein chaar digits hon to wo har aadat mein year, month, day hai. Warna year aakhir mein hai, chaar digits ka ya do ka jinka matlab 20xx hai, aur aadat batati hai ki day pehle hai ya month. Aadat **possible** tab hai jab us se kaagaz ki har date asli date ho aur koi bhi `received` ke baad na ho, yaani us din ke baad jab kaagaz aaya.

**Numbers.** Ek aadat mein fraction se pehle `.` aur groups ke beech `,` hota hai, doosri mein fraction se pehle `,` aur groups ke beech `.`. Groups hona zaroori nahi; hon to pehle mein 1 se 3 digits aur aage har ek mein theek 3. Fraction bhi zaroori nahi, aur usme 1 se 3 digits hote hain. Aadat possible tab hai jab kaagaz ka har number us se padha ja sake.

Value wahan do jahan **saari possible aadatein ek hi value dein**, warna `None`. Koi aadat possible na ho to poori list `None` hai: kaagaz insaan ko dekhna hoga.
