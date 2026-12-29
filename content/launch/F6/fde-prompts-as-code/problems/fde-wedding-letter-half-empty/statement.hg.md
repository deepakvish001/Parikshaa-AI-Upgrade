Prompt template ki jagahein booking ki values se bharo, ya batao ki kaunsi values missing hain.

Rangoli Marriage Hall chitthiyan model se likhwata hai. Ek booking mein date nahi thi, to model ne ek bana di, aur parivaar ne wahi card par chhapwa li.

**`fill(template, values)` likho.**

- `template`: prompt ka text. Usme **jagah** matlab ek `{`, `a` se `z` aur `_` mein se ek ya zyada, phir `}`, jaise `{guest_name}`. Baaki har `{` ya `}` aam text hai.
- `values`: booking se bana dict. Har value text, poora number ya `None` hai.

Jagah **missing** hai jab uska naam `values` mein nahi hai, ya uski value `None` hai, ya value aisa text hai jo khaali hai ya jisme sirf spaces hain. Number `0` bhi baaki values jaisa hi hai.

**Return karo:**

- `{"text": filled, "missing": []}` agar koi jagah missing nahi. `filled` mein har jagah par uski value aati hai, theek waisi jaisi booking mein hai. Jo value khud jagah jaisi dikhe wo waisi hi rehti hai.
- Warna `{"text": None, "missing": names}`: har missing naam ek baar, us kram mein jisme wo template mein pehli baar aate hain.

Jin values ko koi jagah nahi maangti, unhe chhod do.
