Class `Ledger` mein `static Comparator<Account> byBalance()` likho, jo accounts ko **sabse kam balance se sabse zyada** order kare; barabar balance mein **chhota `id` pehle**.

`Account` ke `int` fields `id` aur `balance`. Balance negative aur dono taraf **bahut bada**, `int` ki limits tak, ho sakta hai.

Program tumhare comparator se sort karke ids print karta hai, aur isi se pehla aur aakhri account bhi.
