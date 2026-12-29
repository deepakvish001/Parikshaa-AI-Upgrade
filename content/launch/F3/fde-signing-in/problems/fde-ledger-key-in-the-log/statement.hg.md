Farida ki accounting firm apne clients ke ledger ek API se padhti hai. Purani scripts firm ki key link mein daal deti hain. Har link office ke proxy ke log mein likha jaata hai, aur wo log chaalees log padh sakte hain. Key ko header mein jaana hai.

**`clean_request(url, headers)` likho.** Ye do cheezein lautata hai: naya link aur naye headers.

- Key us query field ki value hai jiska naam `api_key` hai, bade ya chhote letters mein (`API_KEY`, `Api_Key`). Sirf yahi poora naam ginta hai: `api_key_date` doosra field hai. Ye field zyada se zyada ek baar hota hai.
- Us field ko link se nikaalo. **Link ka baaki sab kuch letter by letter waisa hi rahe**, usi kram mein. Agar koi field na bache, to `?` bhi hatao.
- `Authorization` header jodo jiski value `Bearer ` aur phir key ho. Link mein key ke andar `%2B` jaise code ho sakte hain; header ko asli letters chahiye. Link ka `+` asli `+` hi hai.
- Agar headers mein `Authorization` pehle se hai, bade ya chhote letters mein, to headers ko waise hi rehne do aur sirf link saaf karo.
- Agar key hai hi nahi ya khaali hai, to koi header mat jodo.
