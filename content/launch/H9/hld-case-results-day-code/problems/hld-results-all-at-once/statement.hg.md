**Ek class `Site` likho jo paas ke students ko exam results dikhaye: opening se pehle kuch nahi, aur har theek kiya hua result usi second se, jis second se baaki saari sites use dikhati hain.**

Board ka office apne messages ko 1, 2, 3, … number deta hai aur har message har site ko bhejta hai. Message der se aa sakta hai, dobara aa sakta hai, aage-peeche aa sakta hai, ya raaste me kho sakta hai. Program har site ke liye ek `Site(opening)` banata hai; `opening` wo second hai jahan se students results dekh sakte hain. Samay poore seconds me hai. `roll` aur `no` poore numbers hain, `text` ek shabd hai.

- `put(no, roll, text, start)`: message `no` aa gaya. Wo kehta hai: second `start` se `roll` ka result `text` hai. Theek kiya hua result bas usi `roll` ka naya message hota hai.
- `promise(last, until)`: office kehta hai ki `last` se bade number wale har message ka `start` `until` ya uske baad ka hai. Ye un messages par bhi lagta hai jo abhi likhe nahi gaye, aur hamesha sach hota hai. Site ko kai promises mil sakte hain, aur purana promise naye ke baad bhi aa sakta hai.
- `ask(now, roll)`: ek student result maangta hai. Inme se jo pehle lage, wahi lautao:

1. `"wait"` agar `now` `opening` se pehle hai. Ye har `roll` par lagta hai, chahe site use jaanti ho ya nahi.
2. `"origin"` agar site **pakki** nahi hai. Wo tab pakki hai jab use ab tak mile promises me se kam se kam ek aisa ho jisme `now < until` ho, aur site ke paas 1 se usi promise ke `last` tak ke saare messages hon. (Student ko tab office bhej diya jaata hai.)
3. Is `roll` ka `text`. `roll` ke un messages ko dekho jo site ke paas hain aur jinka `start` `now` ke baad ka nahi, aur sabse baad ke `start` wala lo. Agar kai messages ka wahi `start` ho, to unme sabse bade number wala lo.
4. `"unknown"` agar aisa koi message nahi hai.

`put` aur `promise` kuch nahi lautate. Jo message dobara aata hai, wo dono baar ek jaisa hota hai.

**Java, C++ aur JavaScript me.**

- Class aur uske methods ke naam teeno languages me wahi hain.
- Java aur C++: har number `int` hai. `ask` ek `String` (`string`) lautata hai.
- C++: sites ki list banate waqt program `Site` ko copy karta hai, isliye usme `unique_ptr` mat rakho.
