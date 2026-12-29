Ek jewellery company ke database mein har column ka type tay hai. Aaj raat ka load ruk gaya: ek karkhane ne size `free` bheja, aur size column sirf 2 digits ke whole numbers leta hai. Database admin raat mein column badalne deta hai, ek shart par: **wo sirf bada ho sakta hai**. Aaj jo kuch usme aa sakta hai, wo baad mein bhi aana chahiye.

**`widen(column, values)` likho.** Ye wo type return karta hai jo column ko chahiye. `values` aaj raat ke cells hain, text ya `null`; `null` aur khaali text chhod do. Types ye hain:

- `{"kind": "whole", "digits": d}`: zyada se zyada `d` digits ke whole numbers.
- `{"kind": "decimal", "digits": d, "places": p}`: point ke baad zyada se zyada `p` digits aur pehle zyada se zyada `d - p`.
- `{"kind": "date"}`: `YYYY-MM-DD` form ka text.
- `{"kind": "text", "length": n}`: zyada se zyada `n` characters ka koi bhi text.

Cell **number** hai jab wo digits ho, shayad aage `-` ke saath, shayad point aur uske baad aur digits ke saath. `-` digit nahi hai; baaki har digit waise hi gina jaata hai jaisa likha hai, isliye `12.50` mein 2 pehle hain aur 2 baad mein. Par jis cell mein point se pehle ek se zyada digits hain aur pehla `0` hai, jaise `0417`, wo **code** hai, number nahi: number banate hi uska zero kho jaayega.

1. Jis `whole` ya `decimal` column ke saare cells number hain, wo number column hi rehta hai. Wo `whole` tabhi hai jab pehle `whole` tha aur kisi cell mein point nahi. Point se pehle ki jagah aur baad ki jagah, dono alag alag utni hain jitni column ke paas abhi hai ya kisi cell ko chahiye, jo zyada ho.
2. Jis `date` column ke saare cells date ki form mein hain, wo waisa hi rehta hai.
3. Baaki har haal mein column `text` banta hai, ya wahi rehta hai. Uski length sabse lambe cell ki hai, par us sabse lambe text se kam kabhi nahi jo column **aaj** rakh sakta hai: `whole` ke liye `d + 1` (`-` ke liye), `decimal` ke liye `d + 2` (`-` aur point), `date` ke liye 10, `text` ke liye `n`.
