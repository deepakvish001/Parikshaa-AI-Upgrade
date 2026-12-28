Travel desk ka booking tool ek kharab network par railway server se baat karta hai. Editor wala program chalta to hai, par desk ko shikayatein mil rahi hain:

- kuch yaatriyon ke paas **ek order par do seats** hain;
- kuch ko bataya gaya ki booking fail hui, aur ticket baad mein nikal aaya;
- ek yaatri ne kai minute intezaar kiya, kuch to aakhri try khatam hone ke baad bhi.

**Galti dhoondho aur `book(server, order, who, train, tries, base, cap)` ko theek karo.** Ye ek order sambhaalta hai aur `server.call(key, train)` kai baar call kar sakta hai. `key` tumhari pasand ka koi bhi text hai. Jawab ek pair `(word, ticket)` hai:

- `booked`: seat is ticket number par pakki hai.
- `full`: train mein koi seat nahi bachi. Is key ke liye kuch book nahi hua.
- `timeout`: koi jawab nahi aaya. Ho sakta hai server ne seat book kar di ho, ya call us tak pahuncha hi na ho; tum bata nahi sakte.
- `down`: server ne turant mana kar diya. Is call se kuch book nahi hua.

Server har wo key yaad rakhta hai jiske liye uske paas ticket hai. Aisi key wale call ko **wahi ticket** phir milta hai, train koi bhi ho, aur nayi seat nahi li jaati. Koi aur key server tak pahunche to seat bachi hone par nayi seat leti hai.

Desk kya chahta hai:

1. Ek order ke liye zyada se zyada `tries` calls. `booked` ya `full` ke baad aur koi call nahi.
2. Do tries ke beech desk rukta hai. Try $k$ (1 se) ke baad ka intezaar $\min(\text{cap}, \text{base} \cdot 2^{k-1})$ seconds hai. Aakhri try ke baad koi intezaar nahi.
3. Ek order **zyada se zyada ek seat** leta hai. Alag orders alag ichchha hain: wahi yaatri wahi train do baar order kar sakta hai aur tab use do seats milni chahiye.
4. `(status, ticket, waited)` return karo. Status `booked` hai apne ticket ke saath, ya `full`. Saare tries lag jaayein to status `unsure` hai agar unme kam se kam ek `timeout` tha, warna `failed`. Ticket na ho to 0 return karo. `waited` order ke saare intezaar ka jod hai.

`order` aisa number hai jo case ke kisi aur order ka nahi. Ek case ke andar server apni yaaddasht order se order tak rakhta hai.
