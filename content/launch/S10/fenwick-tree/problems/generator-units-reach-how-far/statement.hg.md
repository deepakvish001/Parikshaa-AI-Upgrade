Nikaalo ki backup generator kram me kahan tak gharon ko power de sakta hai.

- Sadak ke ek taraf `n` ghar hain. Ghar `i` ko `need[i]` units chahiye.
- Ghar `l` par laga generator ghar `l, l+1, l+2, ...` ko kram me power deta hai. Ghar ko power tabhi jab uski **poori** need di ja sake. Jis pehle ghar ko poora nahi mil sakta, wahin supply ruk jaati hai.

`q` messages hain:

- `1 i x`: ghar `i` ki need `x` ho jaati hai.
- `2 l s`: ghar `l` par `s` units wala generator judta hai. Ye sirf plan hai; kuch kharch nahi hota.

**Har type 2 message ke liye power paane wala aakhri ghar print karo, ya `l-1` agar ghar `l` ko bhi nahi.** Function `farthestHouse(n, need, ops)` likho (Python aur C me: `farthest_house`).
