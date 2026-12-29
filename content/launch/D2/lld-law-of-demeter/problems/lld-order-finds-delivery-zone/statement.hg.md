**`Order` aur uske helpers ko saaf karo**, taaki order kisi bhi buyer aur kisi bhi ghar ke liye apna delivery zone jaane.

Tumhare editor mein order customer se ghar, aur ghar se city tak chalkar zone padhta hai. Ab aise buyers hain jo customer nahi hain, aur aise ghar jo kisi city mein nahi hain. Order ko ship bhi karna hai.

`Zoned` interface diya hua hai. Usme ek method hai, `zone()`: `1` se `9` tak ka number, ya `0` jab koi zone nahi.

- `City(zone)` ek `Zoned` hai; `setZone(zone)` use naya zone deta hai.
- `CityHome(city)` ek `Zoned` hai: uska zone hamesha wahi hai jo uski city ka **abhi** hai.
- `Customer()` ek `Zoned` hai aur bina ghar ke shuru hota hai, yaani zone `0`.
  - `moveTo(home)` customer ko naya ghar deta hai, koi bhi `Zoned`. Tab se customer ka zone us ghar ka zone hai.
- `Order(buyer, price)`: `buyer` koi bhi `Zoned` hai.
  - `zone()` wo zone return karta hai jo buyer ka **abhi** hai. Ship hone ke baad hamesha ship hone ke waqt ka zone return karta hai.
  - `fee()` `-1` return karta hai jab `zone()` `0` ho; warna `0` jab `price` kam se kam `1000` ho aur zone `1` ya `2` ho; warna zone ka `30` guna.
  - `ship()` order ship karta hai aur true return karta hai. Zone `0` ho ya order pehle ship ho chuka ho to false return karta hai aur kuch nahi badalta.

Program ke paas do apni `Zoned` classes hain: `Village`, bina city ka ghar, aur `Counter`, bina ghar ka buyer.

Python mein methods ke naam `set_zone` aur `move_to` hain.
