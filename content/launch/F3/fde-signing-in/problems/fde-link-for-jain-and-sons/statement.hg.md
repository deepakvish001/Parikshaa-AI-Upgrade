Link ki query ko us ek pakki shakal mein likho jo ledger service apne signature ke liye use karti hai.

Service chahti hai ki har link signed ho. "Jain & Sons" naam ke client par wo "wrong signature" kehti hai, kyunki ek hi query kai tarah se likhi ja sakti hai: `Jain%20%26%20Sons` aur `Jain+%26+Sons` ka matlab ek hi hai.

**`canonical_query(query)` likho.** `query` link ka wo hissa hai jo `?` ke baad aata hai.

1. Query ko har `&` par kaato. Khaali tukde chhod do. Naam **pehle** `=` par khatam hota hai, aur baaki value hai. Jis tukde mein `=` nahi, uski value khaali hai.
2. Naam aur value padho: `+` space hai, aur `%` ke saath do hex digits UTF-8 text ka ek byte hai.
3. Theek `sig` naam wale field ko chhod do. Usmein signature khud hota hai.
4. Naam aur value ko phir se likho. `A` se `Z` aur `a` se `z` letters, digits, aur `-` `.` `_` `~` waise hi rehte hain. **Baaki har byte** `%` aur capital letters wale do hex digits banta hai: space `%20` hai, aur `/` `%2F` hai.
5. Fields ko unke **naye** naam se sort karo, aur naam same ho to nayi value se. Letter by letter, character code se milao. Saare fields rehte hain, do bilkul same ho tab bhi.
6. Har ek ko `name=value` likho, value khaali ho tab bhi, aur unhe `&` se jodo.

**Pakki shakal return karo, ek text.**
