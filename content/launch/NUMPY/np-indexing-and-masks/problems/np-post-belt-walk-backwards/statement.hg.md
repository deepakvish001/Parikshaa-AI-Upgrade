**Function `walk_back(belt, l, r, k)` likho** jo positions `r`, `r - k`, `r - 2k`, ... ke codes, position `l` se neeche kabhi nahi, usi order me, `belt` (1-D `int64` array) ke **view** ke roop me return kare. Positions 1 se numbered hain, aur `belt[i]` position `i` wale parcel ka code hai.

Tumhara function koi value na badle. Call ke baad program chune codes print karta hai, phir tumhare view ke har element me `1000` jodta hai aur poora `belt` print karta hai. Result `belt` ki memory share na kare to wo `copy` print karta hai.
