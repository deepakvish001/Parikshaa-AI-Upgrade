Rangoli Marriage Hall parivaaron ko chitthiyan ek language model se likhwata hai. Pichhle hafte ek booking mein date nahi thi. Program ne prompt phir bhi bhej diya, aur model ne aaram se ek date bana di. Parivaar ne wahi date card par chhapwa li.

**`fill(template, values)` likho.** `template` prompt ka text hai. Usme **jagah** matlab ek `{`, phir `a` se `z` aur `_` mein se ek ya zyada characters, phir `}`, jaise `{guest_name}`. Baaki har `{` ya `}` aam text hai. `values` booking se bana dict hai: har value text, poora number ya `None` hai.

Jagah **missing** hai jab uska naam `values` mein nahi hai, ya uski value `None` hai, ya value aisa text hai jo khaali hai ya jisme sirf spaces hain. Number `0` bhi baaki values jaisa hi hai: 0 rupaye ka advance ek sach baat hai.

- Koi jagah missing na ho to `{"text": filled, "missing": []}` return karo. `filled` mein har jagah par uski value aati hai, theek waisi jaisi booking mein hai. Agar value khud jagah jaisi dikhe, to wo waisi hi rehti hai: parivaar kuch bhi likh sakte hain.
- Ek ya zyada missing hon to `{"text": None, "missing": names}` return karo: har naam ek baar, us kram mein jisme wo template mein pehli baar aate hain.

Jin values ko koi jagah nahi maangti, unse koi nuksaan nahi.
