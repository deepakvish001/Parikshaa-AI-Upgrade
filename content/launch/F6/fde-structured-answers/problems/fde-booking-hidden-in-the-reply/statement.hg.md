Model ki reply ke andar se booking request dhoondo, jo ek JSON object hai.

Travel desk apne model se sirf JSON maangta hai. Phir bhi replies mein namaste hota hai, code fence, ya pehle draft aur phir sudhaar. Desk poori reply par `json.loads` chalata hai aur paanch mein se ek booking kho deta hai.

**`find_request(reply)` likho.** `reply` model ka poora text hai.

1. Text ko left se right padho. Jahan poora JSON object shuru hota hai, use poora lo aur **uske ant ke baad** se aage badho. Isliye object ke andar wala object alag se kabhi nahi dekha jaata.
2. Jis `{` par koi poora JSON object shuru nahi hota, wo sirf text hai. Agle character par badho.
3. Object booking request tabhi hai jab khud usme `kind` key ho. Baaki objects chhod do.
4. Kai booking requests hon to **aakhri** wali maani jaayegi.

Curly brackets model ke vaakyon mein aur JSON ki strings ke andar bhi ho sakte hain.

**Booking request dict ke roop mein return karo**, ya `None` agar ek bhi na ho.
