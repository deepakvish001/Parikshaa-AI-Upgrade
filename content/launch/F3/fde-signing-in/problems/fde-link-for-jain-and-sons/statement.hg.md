Ledger service chahti hai ki har link signed ho. Joseph ki accounting firm ke 300 clients ke liye ye chalta hai. "Jain & Sons" aur kuch auron ke liye service "wrong signature" kehti hai. Signature query se nikalta hai, aur ek hi query kai tarah se likhi ja sakti hai: `Jain%20%26%20Sons` aur `Jain+%26+Sons` ka matlab ek hi hai. Isliye service pehle query ko ek pakki shakal mein laati hai, aur hume theek wahi shakal banani hai.

**`canonical_query(query)` likho.** `query` link ka wo hissa hai jo `?` ke baad aata hai. Wo pakki shakal lautao jo service ke manual mein likhi hai:

1. Query ko har `&` par kaato. Khaali tukde chhod do. Tukde mein naam **pehle** `=` par khatam hota hai, aur baaki value hai. Jis tukde mein `=` nahi, uski value khaali hai.
2. Naam aur value padho: `+` space hai, aur `%` ke saath do hex digits UTF-8 text ka ek byte hai.
3. Theek `sig` naam wale field ko chhod do. Usmein signature khud hota hai.
4. Naam aur value ko phir se likho. `A` se `Z` aur `a` se `z` letters, digits, aur `-` `.` `_` `~` waise hi rehte hain. **Baaki har byte** `%` aur capital letters wale do hex digits ban jaata hai: space `%20` hai, aur `/` `%2F` hai.
5. Fields ko unke **naye** naam se sort karo, aur naam same ho to nayi value se. Letter by letter, character code se milao. Saare fields rehte hain, do bilkul same ho tab bhi.
6. Har ek ko `name=value` likho, value khaali ho tab bhi, aur unhe `&` se jodo.
