Dawa dukaanon ki ek chain ne patients ko cards diye. Card mein saat digits aur ek check mark hota hai. Counter par number haath se type hota hai, aur gyarah dukaanon ki sales sheets galtiyon se bhari hain. Chain ko ye bhi pata hai ki kuch dukaanon ne aise cards diye jo main list tak pahunche hi nahi. Typing ki galti theek honi chahiye. Par naya card kisi aur ka card **nahi** ban-na chahiye: tab dono ki dawa ki history ek ho jaayegi.

Check mark aise banta hai: saat digits ko baayein se daayein 2, 3, 4, 5, 6, 7 aur 8 se guna karo, sabko jodo, aur 11 se divide karke remainder lo. Remainder 10 ko `X` likhte hain. Yaani `3104586` se 6 + 3 + 0 + 20 + 30 + 56 + 48 = 163 milta hai, remainder 9 hai, aur card `31045869` hai.

**`check_card(typed, known)` likho.** `known` cards ki main list hai; sabka check mark sahi hai. Ek dict return karo jisme `status` aur `card` hon:

1. Spaces aur hyphens hatao, aur chhote `x` ko `X` maano. Agar bacha hua saat digits aur phir ek digit ya `X` nahi hai, to status `ask` hai.
2. Check mark sahi hai, to card wahi hai jo type hua. Wo list mein hai to status `known` hai, nahi hai to `new`.
3. Check mark galat hai, to list mein wo cards dhoondo jo type kiye card se **theek ek jagah** alag hain, ya jo **do padosi** signs ki jagah badalne se bante hain. Aisa theek ek card ho, to status `typo` hai aur `card` wahi card hai.
4. Warna status `ask` hai.

`card` aath signs hain, bina spaces aur hyphens ke, aur status `ask` ho to `None`.
