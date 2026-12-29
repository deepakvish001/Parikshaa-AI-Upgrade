**Bug dhoondho aur `load_members(text)` theek karo.** Wo members ki list padhta hai, har line par ek member (code, comma, naam), aur code se naam ka dict return karta hai.

Dairy cooperative isi dict mein members dhoondhta hai. Clerk kehta hai:

> `V7 001` meri screen par sabse pehli line hai, par program kehta hai ki wo hai hi nahi. `V7 002` chalta hai. Jab se maine teen gaon ki lists ek file mein daali, aur bhi members gayab hain.

Code aur naam wahi hone chahiye jo **insaan ko screen par dikhta hai**:

- `U+FEFF` aur `U+200B` screen par koi jagah nahi lete. Ye code ya naam ka hissa kabhi nahi hain, chahe kahin bhi hon.
- `U+00A0`, `U+202F` aur tab space gine jaate hain. Lagataar kai spaces ek hain, aur kinaaron par koi nahi hota.
- Baaki sab jaisa aaya waisa rehta hai, joiner `U+200D` bhi, jo kuch Hindi naamon ko chahiye.
- Line ka pehla comma code khatam karta hai. Naam mein comma ho sakte hain.
- Jis line par kuch dikhta hi nahi, use chhod do. Code do baar aaye to baad wali line maani jaati hai.

**Code se naam ka dict return karo.**
