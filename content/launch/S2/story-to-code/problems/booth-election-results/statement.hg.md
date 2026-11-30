Pune ke Shivaji Nagar ward ne abhi apne councillor ke liye vote diya hai. `m` candidates hain, ids 1 se `m` tak, aur `b` polling booths hain. Ginti khatam hone par har booth counting hall ko ek line bhejta hai: us booth par har candidate ko kitne votes mile.

Returning officer, Mrs Deshpande, ko do results chahiye:

- **overall winner**: wo candidate jise saare booths me milakar **sabse zyada total votes** mile;
- **har candidate** ke liye, usne **kitne booths jeete**. Candidate booth tab jeetta hai jab use us booth par sabse zyada votes milein.

Tie id se tay hota hai: **tie par chhoti id wala candidate jeetta hai**. Ye rule overall winner aur har booth dono par lagta hai. To jis booth par har candidate ko 0 votes mile, wo candidate 1 jeetta hai.

Dhyan do ki winner votes se tay hota hai, booths se nahi. Koi candidate sabse zyada booths jeet kar bhi overall haar sakta hai.

Isse do functions se likho:

- `leaderOf(a)` array `a` ki sabse badi value ka index lautata hai, tie par chhota index;
- `addBooth(totals, won, row)` ek booth jodta hai: `row` ki har ginti `totals` me jodta hai, aur us booth ke leader ke liye `won` me 1 jodta hai. Ye diye gaye arrays ko badalta hai.

Inke aas-paas ka program booths ek-ek karke padhta hai, `addBooth` bulata hai, aur phir `leaderOf(totals) + 1` aur array `won` print karta hai. Indexes 0 se shuru hote hain, ids 1 se. Total ek booth ki ginti se bahut bada ho sakta hai, isliye totals ke liye 64-bit integers chahiye.
