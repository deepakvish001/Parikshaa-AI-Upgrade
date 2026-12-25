Hostel mess har din ka bill text ke roop mein save karti hai. Pehli line heading `token;name;amount` hai, aur har agli line ek student hai. Values `;` se alag hoti hain, comma se nahi.

Token ek code hai, number nahi: `007` aur `7` do alag tokens hain, isliye **aage ke zeros bache rehne chahiye**.

**Function `read_bill(text)` likho.** Use poori file ek string mein milti hai aur wo DataFrame lautata hai jisme columns `token`, `name`, `amount` hain, file ke order mein. `token` mein text hona chahiye aur `amount` mein integers.

Aas paas ka program rows ki ginti, total amount aur saare tokens print karta hai.
