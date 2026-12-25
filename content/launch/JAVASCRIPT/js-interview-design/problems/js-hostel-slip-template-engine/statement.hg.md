Hostel office templates se parchiyan print karta hai. Template mein `{{ room.no | pad:4 }}` jaise tags hote hain, aur student ki details ek nested object hai.

**Function `render(template, data)` likho** jo bhari hui line return kare.

Tag matlab `{{`, phir bina `{` ya `}` wala koi bhi text, phir `}}`. Us text ko `|` par todo aur har tukde ke aas paas ke spaces hata do. Pehla tukda **path** hai, baaki **filters** hain.

- Path ek ya zyada names hain jo dots se jude hain. Name chhote letter se shuru hota hai aur aage chhote letters ya digits hote hain.
- Filters hain `upper`, `lower`, `pad:N` (length `N` hone tak ant mein `.` jodo; `N` mein 1 ya 2 digits) aur `or:WORD` (text khaali ho to `WORD` lo, jo letters aur digits se bana hai). Ye left se right lagte hain.

Agar path ya koi filter in forms mein nahi hai, to tag **jaisa likha hai waisa** rehta hai. Warna `data` mein path par chalo, sirf object ki **apni** keys use karke. Koi key na ho, ya path ek object par khatam ho, to text khaali hai. Number normal tarike se likha jaata hai, `0` bhi.

Tag ki jagah rakha gaya text dobara kabhi tag ki tarah nahi padha jaata.
