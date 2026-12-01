Diwali se pehle Jaipur ki ek gali ke parivaar apni gali metre 0 se metre `L` tak paint karwaana chahte hain. Kai painters society me offers lekar aaye. Painter `i` kehta hai: "Main `l` aur `r` ke beech ka koi bhi metre `c` rupaye prati metre me paint kar sakta hoon". Offer `[l, r)` ke metres dhakta hai: metre `l` andar, metre `r` nahi. To offer `0 6 5` 6 metres, 0, 1, 2, 3, 4 aur 5, ko 5 rupaye prati metre par dhakta hai.

Kitne bhi painters ek saath kaam kar sakte hain, aur har metre kisi bhi us painter ko diya ja sakta hai jiska offer use dhakta ho. Society ki secretary Mrs. Rathore har metre us sabse saste painter ko dengi jo use paint kar sake.

**Har gali ke liye `[0, L)` ka har metre paint karne ka sabse kam kul kharch print karo.** Agar koi metre kisi bhi offer se nahi dhaka, to gali poori nahi ho sakti: `-1` print karo.

Function `cheapestPaint(L, offers)` likho (Python aur C me: `cheapest_paint`) jo ek gali ke liye ye kharch lautaye. Kul kharch `10^6 · 10^4 = 10^10` tak ho sakta hai, jo 32-bit `int` me nahi aata: 64-bit numbers lo. Ek gali me `3 · 10^4` offers ho sakte hain, isliye gali ke har tukde ke liye har offer jaanchna bahut dheema hai.
