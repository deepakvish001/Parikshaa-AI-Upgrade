**`Fastest`, `Cheapest`, `FewestChanges` aur `Planner` classes likho**, taaki trip planner apne routes mein se kisi bhi tareeke se chun sake.

Do cheezein di hui hain. `Route` ke fields hain `name`, `minutes`, `rupees` aur `changes` (kitni baar bus badalni hai). `RouteChoice` interface mein ek method hai, `pick(routes)`: use kam se kam ek route wali list milti hai, jodne ke kram mein, aur wo chuna hua `Route` return karta hai.

- `Fastest()`, `Cheapest()` aur `FewestChanges()` sabse kam `minutes`, `rupees` ya `changes` wala route chunte hain. Barabar hone par jo pehle joda gaya wo chuna jaata hai.
- `Planner(choice)` bina routes ke shuru hota hai aur uske chaar methods hain:
  - `addRoute(route)` `true` return karta hai. Is naam ka route pehle se ho to kuch nahi badalta aur `false` return karta hai.
  - `closeRoute(name)` route hata kar `true` return karta hai, ya aisa route na ho to `false`.
  - `setChoice(choice)` purani choice ki jagah doosri rakhta hai.
  - `best()` us route ka naam deta hai jo choice is waqt ke routes mein se chunti hai, ya `none` jab koi route na ho.

Program ke paas apni ek choice hai, `Within`. Kisi bhi choice ki tarah **wo us list ko badal sakti hai jo use di gayi**. Tumhare planner ke routes waise hi rehne chahiye.

Python mein methods ke naam `add_route`, `close_route` aur `set_choice` hain.
