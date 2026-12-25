Post office savings accounts chalata hai. Har account ka ek `id` aur ek `balance` hai. Balance negative ho sakta hai (udhaar) aur dono taraf **bahut bada**, `int` ki limit tak.

Postmaster ko ledger **sabse kam balance se sabse zyada** tak chahiye. Barabar balance wale accounts mein **chhota `id` pehle** aata hai.

**Class `Ledger` mein method `static Comparator<Account> byBalance()` likho.** `Account` mein `int` fields `id` aur `balance` hain.

Iske aas paas ka program likha hua hai. Wo accounts padhta hai, tumhare comparator se sort karta hai aur ids print karta hai. Usi comparator se wo sabse pehla aur sabse aakhri account bhi print karta hai.
