**`Cinema` class likho**, jo customer ki chuni hui seats kuch minute ke liye rakhti hai aur paisa aane par bech deti hai.

`Till` interface diya hua hai: `charge(who, amount)` customer se `amount` rupaye leta hai aur true return karta hai, ya false return karta hai aur kuch nahi leta. Program apna `Till` deta hai, jo har call likh leta hai.

`Cinema(till, holdFor)` ke ye methods hain. `now` minute mein samay hai; wo kabhi peeche nahi jaata.

- `addShow(show)`: true, ya false jab wo naam pehle se ho.
- `addSeats(show, kind, price, count)`: ek kind ki `count` seats jodta hai, har ek `price` rupaye ki. Show ki seats ke number `1` se hain, aur nayi seats aakhri ke baad se chalti hain. Pehli nayi seat ka number return karta hai; `0`, aur kuch nahi jodta, jab show anjaan ho ya show ke paas wo kind pehle se ho.
- `hold(show, who, seats, now)`: list `seats` ki saari seats `who` ke liye rakhta hai aur hold ka number return karta hai: `1`, `2`, `3` aur aage, saare shows milaakar. `0` return karta hai, kuch nahi rakhta aur koi number kharch nahi karta jab show anjaan ho ya ek bhi seat na ho ya khaali na ho. Program ke paas saari `hold` calls ke liye ek hi list hai aur wo use har baar dobara bharta hai.
- `pay(number, now)` pehla word return karta hai jo sahi baithe:
  - `unknown`: aisa hold hai hi nahi
  - `paid`: iska paisa aa chuka hai
  - `over`: ise chhod diya gaya, ya iska samay khatam ho gaya
  - `declined`: till ne mana kiya; hold jaisa tha waisa rehta hai
  - `ok`: seats bik gayi
- `release(number, now)`: hold chhodta hai. True sirf tab jab uska paisa na aaya ho aur wo `over` na ho.
- `free(show, kind, now)`: us kind ki khaali seats ke number, badhte kram mein. Anjaan show ya kind ke liye khaali.

Minute `t` par bana hold minute `t + holdFor - 1` tak ginta hai. Minute `t + holdFor` par uska samay khatam hai aur seats khaali hain.

**Ek `pay` mein till se theek ek baar poochha jaata hai, hold ki saari seats ke daam ke liye, aur tabhi jab jawab `declined` ya `ok` hoga.**

Python mein: `add_show`, `add_seats`.
