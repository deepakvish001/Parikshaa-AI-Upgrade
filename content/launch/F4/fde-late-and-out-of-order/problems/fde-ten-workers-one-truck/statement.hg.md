Ek blood bank apne refrigerated trucks ke darwaze dekhta rehta hai. Saare messages ke liye ek worker dheema tha, isliye kisi ne das chala diye. Kaam tez hua, par galat: ek truck ka "door shut" worker 3 ne nipta diya jabki usi truck ka "door open" abhi worker 7 ke paas tha, aur screen "open" par ruki rahi.

**Class `Dispatcher` likho.** Wo tay karti hai ki worker ko agla kaunsa message mile. Message ek dict hai jisme `id` (poora number jo har message ke saath badhta hai) aur `truck` hain.

- `add(message)`: naya message intezaar mein hai. Ye `id` ke kram mein add hote hain.
- `next()`: ek worker khaali hai. Intezaar karte messages mein se **sabse chhoti `id`** wala wo message return karo jiske truck ka **koi** message abhi kisi worker ke paas nahi hai, ya `None` agar aisa koi nahi. Jo message return kiya, wo ab se us worker ke paas hai.
- `done(message)`: worker ne ye message poora kar diya.
- `failed(message)`: worker se nahi hua. Message phir intezaar mein hai, aur use **apne truck ke har baad wale message se pehle** dobara try karna hai. Uski `id` wahi rehti hai, isliye jagah bhi.

Kharab sensor wale ek hi truck ke 20,000 messages intezaar mein ho sakte hain, isliye `next()` har baar poori waiting list nahi dekh sakta.

Class ke aas paas ka program workers ban jaata hai. Jis second mein kuch hota hai, usme pehle wo messages bataye jaate hain jo ab khatam hue (`done` ya `failed`), phir naye messages add hote hain, aur phir har khaali worker `next()` call karta hai jab tak koi khaali worker na bache ya tum `None` na lautao.
