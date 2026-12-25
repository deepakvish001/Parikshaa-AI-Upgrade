Ek post office mein `belt[i]` belt ki position `i` par rakhe parcel ka code hai (positions 1 se numbered hain). Postmaster position `r` se **peeche ki taraf** chalta hai: wo positions `r`, `r - k`, `r - 2k`, ... chunta hai aur position `l` se neeche kabhi nahi jaata.

**Function `walk_back(belt, l, r, k)` likho** jo in positions ke codes, usi order mein jisme wo jaata hai, `belt` (1-D `int64` array) ke **view** ke roop mein return kare.

Tumhara function koi value na badle. Call ke baad program chune hue codes print karta hai, phir tumhare view ke har element mein `1000` jodta hai aur poora `belt` print karta hai. Agar result `belt` ki memory share na kare to wo `copy` print karta hai.
