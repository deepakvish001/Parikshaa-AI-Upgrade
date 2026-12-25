Hostel ka notice board slots ki ek line hai. Har slot me ek character hai: ek letter, ek digit, ya in marks me se ek: `-`, `.`, `_`.

Warden ye repair rule deta hai:

- **Letters** letter slots ke beech jagah badalte hain: unka kram ulta ho jaata hai.
- **Digits** digit slots ke beech jagah badalte hain: unka kram bhi ulta ho jaata hai. Letters aur digits aapas me kabhi swap nahi hote.
- Marks apni jagah se nahi hilte.
- **Capital ya small slot ka hota hai, letter ka nahi.** Jis slot me pehle capital letter tha, usme baad me bhi capital letter rahega. Jis slot me small letter tha, usme small hi rahega.

**Repair ke baad ka board print karo.**

Ise characters ko khud dekh kar karne ki koshish karo, reverse ya case badalne wale ready-made functions ke bina. Function `fixNotice(s)` likho (Python aur C me: `fix_notice`).
