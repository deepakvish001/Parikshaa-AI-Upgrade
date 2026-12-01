Diwali se pehle Jaipur me Kamla aunty ki gift shop boxes ke andar boxes pack karti hai. Hisaab rakhne ke liye unka beta Rohan har packing ko brackets ki ek line me likhta hai: `(` wo pal hai jab cheezein daalne ke liye box khola jaata hai, aur `)` wo pal jab wo band hota hai. Ek ke baad ek likhe boxes bagal-bagal rakhe hain; `(` aur `)` ke beech likha box us box ke **andar** baitha hai. Jaise, `(()(()))` ek bada box hai jisme ek khaali box hai aur ek box hai jiske andar ek khaali box hai.

Kamla aunty boxes ki keemat teen niyamon se lagaati hain:

- **khaali** box `()` 1 rupaye ka hai;
- **bagal-bagal** rakhe boxes ki keemat unki keematon ka **jod** hai;
- jis box ke **andar** cheezein hain uski keemat andar wali cheezon ki keemat ka **double** hai.

To `()` 1 hai, `(())` 2 hai, `()()` 2 hai, aur `(()(()))` `2 · (1 + 2) = 6` hai.

**Line `s` ke boxes ki kul keemat print karo, modulo `1000000007`.**

Ek function `boxValue(s)` likho (Python aur C me `box_value`). Line me 400000 characters ho sakte hain, aur boxes 200000 gehre baith sakte hain, to keemat hazaaron digits ka number ho sakti hai: chalte-chalte remainder lo. Jo function boxes ke har level ke liye ek baar khud ko bulaye, use ek ke upar ek 200000 calls chahiye hongi.
