Ek post office mein har parcel record ki do copies hain, do systems ne type ki hain. Ek system bade numbers `bigint` mein rakhta hai, doosra `number` mein. Clerk ko office ke apne rules wala comparison chahiye.

**`sameRecord(a, b)` likho.** Ye `true` ya `false` return karta hai. Value number, bigint, string, boolean, `null`, `undefined`, ya aisi values ka array ho sakti hai.

- Do arrays tab match hain jab unki length same ho aur order mein item by item match ho.
- `NaN` aur `NaN` match hain.
- Do numbers tab match hain jab barabar hon, par `-0` aur `0` match **nahi** hain.
- Number aur bigint tab match hain jab number poora number ho aur value bilkul same ho. `-0` kisi bigint se match nahi.
- Baaki har case mein dono values ka type same aur value barabar honi chahiye. To `"5"` aur `5` match nahi, `null` aur `undefined` match nahi, aur array sirf array se match hota hai.

Function ke aas paas ka program values banata hai aur `SAME` ya `DIFFERENT` print karta hai.
