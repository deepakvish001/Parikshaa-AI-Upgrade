Ek bus company ko ticket requests text lines ke roop mein milti hain jo JSON **honi chahiye**. Bahut si galat hoti hain.

**Function `readTicket(text)` likho.** Wo naya object `{ name, seat, fare }` return karta hai, ya in messages mein se ek ke saath `Error` throw karta hai. Isi order mein check karo aur pehli failure par ruk jao:

1. `bad json`: text valid JSON nahi hai.
2. `not an object`: value object nahi hai (`null`, arrays, numbers, strings aur booleans object nahi).
3. `bad name`: `name` string nahi hai, ya `trim()` ke baad kuch nahi bachta.
4. `bad seat`: `seat` `1` se `40` tak ka poora number nahi hai.
5. `bad fare`: `fare` `0` se bada finite number nahi hai.

Returned object mein **trimmed** name, seat aur fare hote hain, isi order mein, aur koi doosra field nahi. Quotes ke andar likha number string hai, number nahi. Program har line ke liye tumhara function ek baar call karta hai.
