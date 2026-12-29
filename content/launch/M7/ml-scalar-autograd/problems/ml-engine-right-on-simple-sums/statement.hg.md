Starter wale chhote autograd engine mein **bug dhoondho**. `x * w + b` aur `tanh` ki lambi chains par uske slopes sahi hain, lekin:

- `x = 5` par `x * x`: engine `x` ko slope 5 deta hai. `x` ko 5.001 karne se result lagbhag 0.01 badhta hai, to slope 10 hona chahiye.
- `m = x * w`, phir `m * m`, `x = 3`, `w = 2` par: engine `x` ko slope 12 deta hai. Sahi 24 hai.

`Entry` mein `value`, `slope`, `parents` aur `push` hote hain. `slope` batata hai ki ye entry badle to final result kitni tezi se badalta hai; shuru mein 0.0 hai. `push()` entry ka slope uske parents tak pahunchata hai. `root.settle()` `root` ka slope 1 karta hai aur phir use har us entry ka slope bharna hai jisse `root` bana.

**Class `Entry` ko theek karo** taaki `settle` har tape (operations ki list) par sahi slopes de. Values pehle se sahi hain. Class ka koi bhi hissa dobara likh sakte ho, bas names same rakho. Ek change se pehli report theek ho sakti hai aur koi doosri tape galat reh sakti hai, to apni tapes bhi test karo. Chain 5000 entries lambi ho sakti hai.

Class ke aas paas ka program tape chalata hai, har line par ek operation, 0 se numbered, aakhri line par ek baar `settle()` call karta hai aur uski value aur saare leaves ke slopes print karta hai.
