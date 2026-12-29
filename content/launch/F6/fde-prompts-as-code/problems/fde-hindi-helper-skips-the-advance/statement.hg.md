English prompt ko uske Hindi translation se milao aur batao ki translator ko kya theek karna hai.

Shehnai group ke helpdesk ne advance wala part English mein badla, Hindi mein nahi. Isliye Hindi helper advance kabhi nahi maangta.

**`compare(english, hindi)` likho.** Dono parts ki lists hain; ek list mein koi id do baar nahi aata.

- English part mein `id`, `version` (har badlaav par badhta hai) aur `text` hai.
- Hindi part mein `id`, `of` (kis English version se translate hua) aur `text` hai.

Dono texts mein ye do cheezein ek jaisi honi chahiye, kyunki unhe programs padhte hain:

- **jagah**: `{`, `a` se `z` aur `_` mein se ek ya zyada, `}`, jaise `{date}`;
- **sign**: `[`, `A` se `Z` mein se ek ya zyada, `]`, jaise `[BOOK]`.

Sirf ye ginti mein hai ki text mein **kaunsi** hain, kahan ya kitni baar nahi.

**Lines ki list return karo.** Har English part ke liye, kram se:

1. `<id>: missing` agar is id ka Hindi part nahi hai, ya uska text khaali ya sirf white space hai. Tab is part ke baare mein aur kuch nahi.
2. Warna jo jo sach ho, isi kram mein: `<id>: old` agar `of` English ke `version` ke barabar nahi; `<id>: places` agar jagahein alag hain; `<id>: signs` agar signs alag hain.

Uske baad har us Hindi part ke liye jiska id English mein nahi hai, Hindi list ke kram mein, `<id>: extra`.
