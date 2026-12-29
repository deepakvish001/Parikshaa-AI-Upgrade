**Galti dhoondo aur `book(server, order, who, train, tries, base, cap)` theek karo.** Booking tool kharab network par railway server se baat karta hai, aur shikayatein hain: kuch travellers ke paas **ek order par do seats** hain; kuch ko kaha gaya booking fail hui, aur baad me ticket nikla; ek traveller ne kai minute intezaar kiya, kuch aakhri try khatam hone ke baad bhi.

`book` ek order sambhalta hai aur `server.call(key, train)` kai baar bula sakta hai. `key` tumhari chuni koi bhi text hai. Reply ek pair `(word, ticket)` hai:

- `booked`: seat is ticket number par rakhi hai.
- `full`: train me seat nahi bachi. Is key ke liye kuch book nahi hua.
- `timeout`: koi reply nahi aaya. Server ne seat book ki ho sakti hai ya call dekhi hi na ho; tum jaan nahi sakte.
- `down`: server ne turant mana kiya. Is call ne kuch book nahi kiya.

Server har us key ko yaad rakhta hai jiska ticket uske paas hai. Aisi key wali call ko **wahi ticket** dobara milta hai, train koi bhi ho, aur nayi seat nahi jaati. Server tak pahunchi koi aur key, seat bachi ho to nayi seat le leti hai.

Kya chahiye:

1. Ek order ke liye zyada se zyada `tries` calls. `booked` ya `full` ke baad aur call nahi.
2. Do tries ke beech desk rukta hai. Try $k$ (1 se) ke baad wait $\min(\text{cap}, \text{base} \cdot 2^{k-1})$ seconds hai. Aakhri try ke baad wait nahi.
3. Ek order **zyada se zyada ek seat** leta hai. Alag orders alag ichchhayein hain: wahi traveller wahi train do baar order kare to do seats milni chahiye.
4. `(status, ticket, waited)` return karo. Status `booked` (ticket ke saath) ya `full` hai. Saari tries khatam hon to unme se ek bhi `timeout` thi to `unsure`, warna `failed`. Ticket na ho to 0 do. `waited` order ke waits ka sum hai.

`order` ek number hai jo case ke kisi aur order ka nahi. Ek case me server apni memory order se order rakhta hai.
