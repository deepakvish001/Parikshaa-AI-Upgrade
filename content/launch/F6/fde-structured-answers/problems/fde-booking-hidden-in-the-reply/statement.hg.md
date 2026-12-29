Ek travel desk model se customer ke chat message ko booking request mein badalta hai. Prompt kehta hai "sirf JSON mein jawab do", par replies mein pehle namaste hota hai, ya code fence, ya pehle ek draft aur phir uska sudhaar. Desk ka program poori reply `json.loads` ko de deta hai, aur paanch mein se ek booking kho jaati hai.

**`find_request(reply)` likho.** `reply` model ka poora text hai. Usme se booking request dict ke roop mein return karo, ya `None`.

- Text ko left se right padho. Jahan poora JSON object shuru hota hai, use poora lo aur **uske ant ke baad** se aage badho. Isliye object ke andar wala object alag se kabhi nahi dekha jaata.
- Jis `{` par koi poora JSON object shuru nahi hota, wo sirf text hai. Agle character par badho.
- Object booking request tabhi hai jab khud usme `kind` key ho. Baaki objects chhod do.
- Kai booking requests hon to **aakhri** wali maani jaayegi: model ne khud ko sudhaara hai.
- Ek bhi na ho to `None` return karo.

Curly brackets model ke vaakyon mein aur JSON ki strings ke andar bhi ho sakte hain.
