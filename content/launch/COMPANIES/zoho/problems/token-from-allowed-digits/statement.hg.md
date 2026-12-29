Tumhe chalne wali digit keys ki string `keys` aur ek number `k` milta hai. **`k`-va token lautao.**

- Tokens **positive whole numbers** hain jo sirf `keys` ke digits se bante hain.
- Ek digit kai baar use ho sakta hai. Koi number `0` se shuru nahi hota.
- Tokens value ke badhte kram me hain.

Jaise keys `135` ho to tokens `1, 3, 5, 11, 13, 15, 31, ...` hain. Keys `047` ho to `4, 7, 40, 44, 47, 70, ...` hain.

Function `kthToken(keys, k)` likho (Python aur C me: `kth_token`) jo number string me lautaye.
