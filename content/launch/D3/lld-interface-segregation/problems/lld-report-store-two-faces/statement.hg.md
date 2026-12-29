**`ReportStore` class dobara likho**, taaki padhne wale aur likhne wale ek hi reports ke do alag chehre paayein.

Aaj store khud ko hi de deta hai. Jise reader milta hai wo likh bhi sakta hai, aur saare writers ek hi insaan hain.

Do interface diye hue hain:

- `ReportReader`: `titles()`, `lines(title)`, `authorOf(title)`
- `ReportWriter`: `write(title, line)`, `erase(title)`

`ReportStore()` khaali shuru hota hai aur uske do methods hain:

- `reader()` ek `ReportReader` return karta hai.
- `writer(author)` ek `ReportWriter` return karta hai jo `author` ke naam se kaam karta hai.

Reader:

- `titles()` titles return karta hai, usi kram mein jisme reports bani.
- `lines(title)` report ki lines likhe jaane ke kram mein return karta hai, ya khaali list agar aisi report nahi hai.
- `authorOf(title)` author return karta hai, ya `-` agar aisi report nahi hai.

Writer:

- `write(title, line)` ek line jodta hai. Aisi report na ho to nayi banata hai jo is author ki hoti hai. Report kisi aur ki ho to `false` return karta hai aur kuch nahi badalta.
- `erase(title)` report hatata hai aur `true` return karta hai. Aisi report na ho ya kisi aur ki ho to `false` return karta hai aur kuch nahi badalta. Hataya hua title khaali hai: jo use agli baar likhe wahi uska maalik hai, aur wo `titles()` mein sabse aakhir mein aata hai.

Chehron ke niyam:

- Reader **saath mein `ReportWriter` nahi hona chahiye**, aur writer `ReportReader` nahi hona chahiye. Program dono jaanchta hai. JavaScript mein wo dekhta hai ki kaun se methods hain.
- Chehra lambe samay tak rakha jaata hai. Wo reports hamesha **waisi dikhata hai jaisi abhi hain**, aur kai writers baari baari istemal hote hain.
- Program ko jo list mili, use wo badal sakta hai. Usse reports nahi badalni chahiye.

Do stores mein kuch bhi saanjha nahi hai. Python mein method `author_of` hai.
