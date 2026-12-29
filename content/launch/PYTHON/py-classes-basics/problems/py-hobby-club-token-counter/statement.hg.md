Aisi club class likho jisme har club ke apne members hon, par token count saare clubs ka ek ho.

**Class `HobbyClub` likho.**

- Class ka ek attribute `issued` hai, ab tak diye gaye tokens ki ginti, shuru me `0`. Ise `HobbyClub.issued` se padha jaata hai.
- `HobbyClub(name)` `name` store karta hai aur club ko ek khaali list `members` deta hai.
- `club.join(student)` student ko isi club ke `members` ke ant me jodta hai aur agla token number return karta hai (`1, 2, 3, ...` saare clubs me milakar). Student is club me pehle se ho, to kuch nahi badalta aur `0` return hota hai.

Class ke aas paas ka program kabhi bhi naye clubs kholta hai, tokens dene ke baad bhi, aur `name`, `members` aur `HobbyClub.issued` padhta hai.
