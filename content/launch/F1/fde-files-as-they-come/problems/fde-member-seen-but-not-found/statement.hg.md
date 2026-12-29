**Bug dhoondho.** Gaon ke centres apne members ki list dairy cooperative ko bhejte hain, har line par ek member: code, comma, naam. Hamara program list load karta hai aur usme codes dhoondhta hai. Clerk tumhe ye batata hai:

> `V7 001` meri screen par sabse pehli line hai, par program kehta hai ki wo hai hi nahi. `V7 002` chalta hai. Pichhle hafte maine teen gaon ki lists ek file mein daali, aur ab aur bhi members gayab hain. Kuch ek din milte hain aur agle din nahi. Naam sahi dikhte hain.

**`load_members(text)` theek karo.** Clerk jaisa chalata hai waisa hi wo editor mein hai. Wo code se naam ka dict lautata hai. Code aur naam wahi hone chahiye jo **insaan ko screen par dikhta hai**:

- Do characters screen par koi jagah nahi lete: `U+FEFF` aur `U+200B`. Ye code ya naam ka hissa kabhi nahi hain, chahe kahin bhi hon.
- Space `U+00A0`, space `U+202F` aur tab dikhne mein space jaise hain aur space hi gine jaate hain. Code aur naam mein lagataar kai spaces ek space hain, aur kinaaron par koi space nahi hota.
- Baaki sab jaisa aaya waisa rehta hai, joiner `U+200D` bhi, jo kuch Hindi naamon ko sahi shakl deta hai.
- Line ka pehla comma code khatam karta hai. Naam mein comma ho sakte hain.
- Jis line par kuch dikhta hi nahi, use chhod do. Code do baar aaye to baad wali line maani jaati hai.

Function ke aas paas ka program wo codes dhoondhta hai jo clerk ne type kiye.
