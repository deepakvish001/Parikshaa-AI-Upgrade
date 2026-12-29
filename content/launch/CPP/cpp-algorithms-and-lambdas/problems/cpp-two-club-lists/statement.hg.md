Roll numbers ki do bina order wali lists par **function `compareLists(drama, music)` likho** (neeche bataya), jahan ek number kai baar aa sakta hai (har slot ke liye ek baar).

Maano ek roll number drama sheet par `x` baar aur music sheet par `y` baar hai. Chaar nayi lists use itni baar rakhti hain:

- `either`: `x` aur `y` mein se bada,
- `both`: `x` aur `y` mein se chhota,
- `onlyDrama`: `x - y`, ya negative ho to `0`,
- `unmatched`: `x` aur `y` ka antar, jo bhi bada ho.

**Function `compareLists(drama, music)` likho** jo chaaron lists ek `Lists` object mein return kare, isi order mein, har ek chhote se bade tak sorted. Aas paas ka program har list ki length aur sum print karta hai.
