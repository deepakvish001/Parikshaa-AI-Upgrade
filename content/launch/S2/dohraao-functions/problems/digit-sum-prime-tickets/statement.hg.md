Ramesh ji Jaipur ki ek city bus me conductor hain. Wo jo bhi ticket dete hain, us par ek lamba number chhapa hota hai. Safar mazedaar banane ke liye wo bus ke school ke bachchon ke saath ek chhota game khelte hain.

Wo ticket number ke **digits** jodte hain. Agar wo digit sum ek **prime number** ho, to ticket **lucky** hai aur uske maalik ko ek toffee milti hai. Jaise, ticket 2003 ka digit sum 2 + 0 + 0 + 3 = 5 hai, aur 5 prime hai, to ye lucky hai. Ticket 121 ka digit sum 1 + 2 + 1 = 4 hai, aur 4 = 2 × 2 prime nahi hai.

Yaad rakho: **1 prime number nahi hai**. Isliye ticket 10 (digit sum 1) lucky nahi hai.

Tumhe `t` ticket numbers milte hain. **Har ticket ke liye `LUCKY` print karo agar uska digit sum prime hai, aur `PLAIN` agar nahi hai.**

Isse do chhote functions se likho:

- `digitSum(n)` `n` ke digits ka sum lautata hai;
- `isPrime(x)` true lautata hai agar `x` prime hai.

Phir ticket tab lucky hai jab `isPrime(digitSum(n))` true ho.

Ticket numbers bahut lambe ho sakte hain: 10^18 tak. Ye 32-bit `int` me nahi aate.
