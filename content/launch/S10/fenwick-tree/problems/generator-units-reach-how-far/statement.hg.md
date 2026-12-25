Ek street ke ek taraf `n` ghar hain. Ghar `i` ko aaj `need[i]` units bijli chahiye. Transformer kharab hone par board kisi ghar `l` par backup generator lagata hai. Generator ghar `l, l+1, l+2, ...` ko isi kram me bijli deta hai. Ghar ko bijli tabhi milti hai jab uski **poori** zaroorat di ja sake. Jis pehle ghar ko poora nahi mil sakta, wahin supply ruk jaati hai.

`q` messages aate hain:
- `1 i x`: ghar `i` ki zaroorat ab `x` hai.
- `2 l s`: ghar `l` par `s` units wala generator lagta hai. Ye sirf plan hai, kuch kharch nahi hota.

**Type 2 ke har message ke liye wo aakhri ghar print karo jise bijli milti hai. Agar ghar `l` ko bhi nahi milti, to `l-1` print karo.** Function `farthestHouse(n, need, ops)` likho (Python aur C me: `farthest_house`).
