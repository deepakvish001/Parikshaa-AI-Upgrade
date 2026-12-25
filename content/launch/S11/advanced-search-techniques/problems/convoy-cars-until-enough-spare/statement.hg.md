Highway par ek line me `n` police posts hain, number `1` se `n`. Post `i` par `v_i` free cars hain. Tumhe `q` requests order me handle karni hain:

- `1 i x`: post `i` par free cars ki ginti `x` ho jaati hai.
- `2 s x`: ek convoy post `s` se chalta hai aur posts `s, s+1, ..., r` visit karta hai. Ant me **ek visited post apni saari cars local reserve ke roop me rakh leta hai**: jis visited post par sabse zyada cars hain. Baaki saare visited posts ki cars convoy me aa jaati hain.

**Har type 2 request ke liye wo sabse chhota `r` print karo jisme convoy ko kam se kam `x` cars milein**, ya `-1` agar `n` tak koi `r` kaam na kare.

Function `convoyEnds(v, ops)` likho (Python aur C me: `convoy_ends`) jo type 2 requests ke jawab lautaye.
