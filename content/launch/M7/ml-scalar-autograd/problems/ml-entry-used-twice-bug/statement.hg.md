**Bug dhoondho.** Ek dost ne starter wala chhota engine likha aur dikhaya ki wo chalta hai: `x * w + b` ke liye har slope sahi tha, aur `tanh` ki lambi chains bhi sahi thin. Phir pottery class ne use sach mein istemal kiya, aur do shikayatein aayin:

- `x * x`, jab `x = 5`: engine `x` ko slope 5 deta hai. `x` ko 5.001 karne par result lagbhag 0.01 badhta hai, isliye slope 10 hona chahiye.
- `m = x * w`, phir `m * m`, jab `x = 3`, `w = 2`: engine `x` ko slope 12 deta hai. Sahi 24 hai.

`Entry` ke paas `value`, `slope`, `parents` aur `push` hain. `slope` matlab is entry ke badalne par aakhri result kitni tezi se badalta hai; shuru mein ye 0.0 hai. `push()` entry ka slope uske parents tak pahunchata hai. `root.settle()` `root` ka slope 1 rakhta hai aur phir use har us entry ka slope bharna hai jisse `root` bana.

**Class `Entry` ko theek karo** taaki `settle` har tape par sahi slopes de. Values pehle se sahi hain. Class ka koi bhi hissa dobara likh sakte ho, par naam wahi rakho. Ek badlaav pehli shikayat theek karke kisi aur tape ko galat chhod sakta hai, isliye **beech** ki aisi entry bhi test karo jo do baar lagti hai. Chain 5000 entries lambi ho sakti hai.

Class ke aas paas ka program ek tape chalata hai, har line par ek operation, ginti 0 se, aakhri line par ek baar `settle()` bulata hai, aur uski value aur saari leaves ke slopes print karta hai.
