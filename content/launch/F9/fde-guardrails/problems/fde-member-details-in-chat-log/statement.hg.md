Chat message mein har email, phone number aur PAN chhupao, aur baaki sab bilkul waisa hi chhodo.

Ek health insurance company apni chats ek log mein rakhti hai jise bahar ki ek team padhti hai. Ek anjaan aadmi ne log se number lekar ek member ko phone kar diya. Ab har message store hone se **pehle** saaf hota hai.

**`hide_details(text)` likho.** Yahan letters matlab sirf `A-Z` aur `a-z`, digits sirf `0-9`.

1. **Email.** Ek ya zyada letters, digits ya `.` `_` `+` `-`, phir `@`, phir do ya zyada hisse jo ek ek dot se jude hon. Hissa letters, digits aur `-` se banta hai. Jitna lamba ho sake utna lo. Ye `[email]` ban jaata hai. Email **sabse pehle** dhoondho: `9876543210@post.in` ek email hai, phone nahi. `meera@okpay` jaisi payment ID mein `@` ke baad dot nahi hai, isliye wo email nahi hai.
2. **Phone.** Das digits, pehla `6`, `7`, `8` ya `9`, paanchve ke baad shaayad ek space ya ek `-`. Aage `+91` ho sakta hai, uske baad ek space ya `-` ho ya na ho; wo bhi chhupta hai. Poori cheez ke theek pehle ya baad **koi digit nahi** hona chahiye: 14 digits ka claim number phone nahi hai. Ye aakhri teen digits ke saath `[phone ..210]` ban jaata hai, taaki desk member ko dhoondh sake.
3. **PAN** (tax card ka number). Paanch letters, chaar digits, ek letter, chhote ya bade, aur theek pehle ya baad **koi letter ya digit nahi**. Ye `[PAN]` ban jaata hai.

**In details ko chhupa kar text return karo.**
