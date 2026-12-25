Ek school mein hobby clubs chalte hain. Har club apne members ki apni list rakhta hai. Saare clubs entry token **ek hi roll** se lete hain, isliye token numbers poore school mein `1, 2, 3, ...` chalte hain.

**Class `HobbyClub` likho.**

- Class ka ek attribute `issued` hai, ab tak diye gaye tokens ki ginti, shuru mein `0`. Ise `HobbyClub.issued` se padha jaata hai.
- `HobbyClub(name)` `name` store karta hai aur club ko ek khaali list `members` deta hai.
- `club.join(student)` student ko isi club ke `members` ke ant mein jodta hai aur agla token number return karta hai. Agar student is club mein pehle se hai, to kuch nahi badalta aur `0` return hota hai.

Class ke aas paas ka program kabhi bhi naye clubs kholta hai, tokens dene ke baad bhi, aur `name`, `members` aur `HobbyClub.issued` padhta hai.
