Tay karo ki type kiya hua card number jaana hua hai, naya hai, typing ki galti hai jo theek ho sakti hai, ya poochhne wali baat hai.

Dawa dukaanon ki ek chain patients ke card number haath se type karti hai. Kuch dukaanon ne aise cards bhi diye jo main list mein nahi hain. Aisa card kisi aur ka card **nahi** ban-na chahiye: do patients ki dawa ki history ek ho jaayegi.

Card mein saat digits aur ek check mark hota hai. Digits ko baayein se daayein 2, 3, 4, 5, 6, 7 aur 8 se guna karo, sabko jodo, aur 11 se divide karke remainder lo; 10 ko `X` likhte hain. Yaani `3104586` se 6 + 3 + 0 + 20 + 30 + 56 + 48 = 163 milta hai, remainder 9 hai, aur card `31045869` hai.

**`check_card(typed, known)` likho.** `known` main list hai; uske saare check mark sahi hain.

1. Spaces aur hyphens hatao, aur chhote `x` ko `X` maano. Bacha hua saat digits aur phir ek digit ya `X` nahi hai: `ask`.
2. Check mark sahi hai: card list mein hai to `known`, warna `new`.
3. Galat hai, to list mein wo cards dhoondo jo type kiye card se **theek ek jagah** alag hain, ya jisme **do padosi** signs ki jagah badli hai. Aisa theek ek card ho: `typo`.
4. Warna: `ask`.

**Ek dict return karo jisme `status` (inme se ek word) aur `card` hon:** `known` aur `new` ke liye type kiya hua card, `typo` ke liye list wala card, `ask` ke liye `None`. Card uske aath signs hain, bina spaces aur hyphens ke.
