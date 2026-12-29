**Har member ko hall `A` ya hall `B` me bithao taaki sabki limit bani rahe.** In limits ke saath ye hamesha mumkin hai. Koi bhi sahi seating print karo.

- `n` members aur `m` dushmaniyan hain. Har dushmani do alag members ke beech hai.
- Agar member `i` hall `A` me baithe, to wo **hall `A` me zyada se zyada `a_i` dushman** sahega. Hall `B` me baithe to hall `B` me zyada se zyada `b_i` dushman.
- Ye pakka hai ki `a_i + b_i ≥ r_i − 1`, jahan `r_i` member `i` ke dushmanon ki ginti hai.
- Koi hall khali bhi reh sakta hai.

Function `splitHalls(n, a, b, edges)` likho (Python aur C me: `split_halls`) jo seating ko `A` aur `B` ki string ke roop me lautaye.
