Intezaar karte messages kai workers ko do, par ek hi truck ke do kabhi ek saath ya kram ke bina nahi.

Ek blood bank apne refrigerated trucks ke darwaze dekhta hai. Worker 3 ne "door shut" nipta diya jabki usi truck ka "door open" abhi worker 7 ke paas tha, aur screen "open" par ruki rahi.

**Class `Dispatcher` likho.** Message ek dict hai jisme `id` (poora number jo har message ke saath badhta hai) aur `truck` hain.

- `add(message)`: naya message intezaar mein hai. Ye `id` ke kram mein add hote hain.
- `next()`: ek worker khaali hai. Intezaar karte messages mein **sabse chhoti `id` wala wo message return karo** jiske truck ka **koi** message abhi kisi worker ke paas nahi, ya `None` agar aisa koi nahi. Wo message ab se us worker ke paas hai.
- `done(message)`: worker ne use poora kar diya.
- `failed(message)`: worker se nahi hua. Wo usi `id` ke saath phir intezaar mein hai, aur use **apne truck ke har baad wale message se pehle** try karna hai.

Kharab sensor wale ek truck ke 20,000 messages intezaar mein ho sakte hain, isliye `next()` har baar poori waiting list nahi dekh sakta.

Class ke aas paas ka program workers ban jaata hai. Jis second mein kuch hota hai, usme pehle ab khatam hue messages bataye jaate hain (`done` ya `failed`), phir naye add hote hain, phir har khaali worker `next()` call karta hai jab tak koi khaali na bache ya tum `None` na lautao.
