HTTP header lines ki list ko ek dict mein badlo jo hamesha ek hi tarah se likha ho.

Builder ka system do gateway ke peeche hai: ek `X-Request-Id` likhta hai, doosra `x-request-id`. Isliye portal ko request number kisi din milta hai, kisi din nahi, aur login ke baad do cookies mein se ek kho jaati hai.

**`tidy_headers(pairs)` likho.** `pairs` `[name, value]` ki list hai, aane ke kram mein. In niyamon se **ek dict return karo**:

- Key naam ko chhote letters mein likhkar banti hai. `ETag`, `Etag` aur `etag` ek hi header hain.
- Value ke dono siron se spaces aur tabs hata do. Uske baad khaali bachi value bhi gini jaati hai.
- Header ek se zyada baar aaya ho to uski values aane ke kram mein `", "` se jodo.
- `content-type`, `content-length` aur `retry-after` ki ek hi value ho sakti hai. Koi ek se zyada baar aaye to pehli rakho.
- `set-cookie` kabhi nahi judta, kyunki cookie ke andar apne comma hote hain. Uski value hamesha texts ki **list** hai, ek hi baar aaya ho tab bhi.
