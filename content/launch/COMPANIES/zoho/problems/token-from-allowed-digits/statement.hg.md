Ek mandir ka office tokens print karta hai, par printer purana hai: sirf kuch digit keys chalti hain. Chalne wali keys string `keys` me di gayi hain.

Tokens **positive whole numbers** hain jo sirf chalne wali keys se bante hain. Ek key kai baar use ho sakti hai. Koi number `0` se shuru nahi hota. Tokens apni value ke badhte kram me print hote hain: pehle sabse chhota aisa number, phir agla.

**Token number `k` par kaunsa number hai?**

Jaise keys `135` ho to tokens `1, 3, 5, 11, 13, 15, 31, ...` hain. Keys `047` ho to `4, 7, 40, 44, 47, 70, ...` hain.

Function `kthToken(keys, k)` likho (Python aur C me: `kth_token`) jo number ko string me lautaye.
