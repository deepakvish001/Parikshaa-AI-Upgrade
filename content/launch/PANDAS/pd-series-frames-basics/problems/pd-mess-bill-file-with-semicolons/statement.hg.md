Mess bills ki text file ko DataFrame me padho.

Pehli line heading `token;name;amount` hai, aur har agli line ek student hai. Values `;` se alag hoti hain, comma se nahi.

Token ek code hai, number nahi: `007` aur `7` do alag tokens hain, isliye **aage ke zeros bache rehne chahiye**.

**Function `read_bill(text)` likho.** Use poori file ek string me milti hai aur wo **DataFrame return karta hai** jisme columns `token`, `name`, `amount` hain, file ke order me. `token` me text hona chahiye aur `amount` me integers.

Aas paas ka program rows ki ginti, total amount aur saare tokens print karta hai.
