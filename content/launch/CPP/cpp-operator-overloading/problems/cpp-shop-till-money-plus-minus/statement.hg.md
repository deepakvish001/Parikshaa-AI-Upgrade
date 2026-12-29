`struct Money { long long paise; };` ke liye `operator+` aur `operator-` likho; dukaan apna galla isi type mein rakhti hai.

Har ek do `const Money&` leta hai aur naya `Money` deta hai: `a + b` mein dono ke paise, aur `a - b` mein `a` ke paise se `b` ke ghata kar. Galla zero se neeche ja sakta hai.

Program likha hua hai. Galla zero se shuru karta hai, har entry (sale ya return) par `till + m` ya `till - m` karta hai, aur har ek ke baad galla print karta hai.
