Channapatna ka ek khilone wala ek puzzle bechta hai jisme wire par `n` rings hain, number `1` se `n` tak. Har ring on (`1`) ya off (`0`) hai. Ek move me tum ek ring badalte ho, on se off ya off se on:

- ring `1` kabhi bhi badli ja sakti hai;
- ring `i`, jahan `i ≥ 2`, tabhi badli ja sakti hai jab ring `i - 1` on ho aur `1, 2, ..., i - 2` wali saari rings off hon.

Ek customer puzzle ko `state` haalat me wapas laata hai. Uske paas ek note bhi hai jisme uski pasand ki haalat likhi hai, par uske kuch letters mit gaye hain. Note `note` me har ring ke liye `0`, `1` ya `?` hai, aur `?` ka matlab hai ki ring on ya off kuch bhi ho sakti hai. Koi haalat note se **mel khaati** hai agar wo har bache hue letter se milti hai.

Khilone wale ko nahi pata ki kaunsi mel khaane wali haalat chahiye. Isliye wo har mel khaane wali haalat ke liye ek guide sheet likhta hai: `state` se us haalat tak moves ki sabse chhoti list. Agar `state` khud mel khaati hai, to uski sheet me 0 moves hain.

**Saari sheets ke moves ka total batao**, modulo `10^9 + 7`. Har haalat se har doosri haalat tak pahuncha ja sakta hai.

Function `totalMoves(state, note)` likho (Python aur C me: `total_moves`) jo ek puzzle ke liye ye total lautaye.
