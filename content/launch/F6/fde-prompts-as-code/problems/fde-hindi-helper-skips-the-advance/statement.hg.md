Shehnai group ka helpdesk English aur Hindi bolta hai, har bhasha ka ek prompt hai. English mein helper advance maangta hai. Hindi mein kabhi nahi: advance wala part May mein dobara likha gaya, aur Hindi sheet ko kisi ne chhua nahi. Tumhe ek check chahiye jo har release se pehle chale aur translator ko theek theek bataye ki kya karna hai.

Prompt parts ki list hai. English part mein `id`, `version` (har badlaav par badhta hai) aur `text` hai. Hindi part mein `id`, `of` (kis English version se translate hua) aur `text` hai.

Text ki do cheezein dono bhashaon mein ek jaisi honi chahiye, kyunki unhe programs padhte hain:

- **jagah**: `{`, `a` se `z` aur `_` mein se ek ya zyada, `}`, jaise `{date}`;
- **sign**: `[`, `A` se `Z` mein se ek ya zyada, `]`, jaise `[BOOK]`, jo model ko apne jawab mein likhna hota hai.

**`compare(english, hindi)` likho.** Ye lines ki list lautata hai. Har English part ke liye, kram se:

1. `<id>: missing` agar is id ka Hindi part hai hi nahi, ya uska text khaali hai ya sirf white space hai. Tab is part ke baare mein aur kuch mat kaho.
2. Warna inme se jo jo sach ho, isi kram mein: `<id>: old` agar `of` English ke `version` ke barabar nahi; `<id>: places` agar dono texts ki jagahein ek jaisi nahi; `<id>: signs` agar dono ke signs ek jaise nahi.

Uske baad har us Hindi part ke liye jiska id English mein nahi hai, Hindi list ke kram mein, `<id>: extra`.

Hindi mein shabd doosre kram mein aate hain aur koi naam do baar aa sakta hai. Isliye sirf ye ginti mein hai ki text mein **kaunsi** jagahein aur signs hain, kahan ya kitni baar nahi. Ek list mein koi id do baar nahi aata.
