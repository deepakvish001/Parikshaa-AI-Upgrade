Builder ka sales system do gateway ke peeche hai, ek Pune mein aur ek Surat mein. Pune `X-Request-Id` likhta hai, Surat `x-request-id`. Portal ke code ko request number kisi din milta hai, kisi din nahi, aur login ke baad do cookies mein se ek kho jaati hai.

**`tidy_headers(pairs)` likho.** `pairs` `[name, value]` ki list hai, usi kram mein jismein lines aayi thi. Aisa dict return karo jise baaki program bina jhatke ke use kar sake:

- Key naam ko chhote letters mein likhkar banti hai. `ETag`, `Etag` aur `etag` ek hi header hain.
- Value ke dono siron se spaces aur tabs hata do. Uske baad value khaali ho sakti hai; tab bhi wo gini jaati hai.
- Jo header ek se zyada baar aaya, uski values aane ke kram mein `", "` se judti hain.
- `content-type`, `content-length` aur `retry-after` ki ek hi value ho sakti hai. Inmein se koi ek se zyada baar aaye to pehli rakho.
- `set-cookie` kabhi nahi judta, kyunki cookie ke andar apne comma hote hain. Uski value hamesha texts ki **list** hai, ek hi baar aaya ho tab bhi.
