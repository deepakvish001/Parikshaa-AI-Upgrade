Link se API key nikaal kar use header mein daalo.

Ek accounting firm ki purani scripts key ko link mein daal deti hain, aur proxy ka saare links wala log chaalees log padh sakte hain.

**`clean_request(url, headers)` likho.** **Do cheezein return karo**: naya link aur naye headers.

- Key us query field ki value hai jiska naam `api_key` hai, bade ya chhote letters mein (`API_KEY`, `Api_Key`). `api_key_date` doosra field hai. Key wala field zyada se zyada ek baar hota hai.
- Us field ko link se nikaalo. **Link ka baaki sab kuch letter by letter waisa hi rahe**, usi kram mein. Agar koi field na bache, to `?` bhi hatao.
- `Authorization` header jodo jiski value `Bearer ` aur phir key ho. Link mein key ke andar `%2B` jaise code ho sakte hain; header ko asli letters chahiye. Link ka `+` asli `+` hi hai.
- Agar headers mein `Authorization` pehle se hai, bade ya chhote letters mein, to headers ko waise hi rehne do aur sirf link saaf karo.
- Agar key hai hi nahi ya khaali hai, to koi header mat jodo.
