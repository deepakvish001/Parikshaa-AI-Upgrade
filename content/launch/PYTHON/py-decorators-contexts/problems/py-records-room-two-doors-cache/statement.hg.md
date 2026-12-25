Hospital ka records room patient files kholta hai. Sirf kuch roles padh sakte hain, aur haal mein khuli files desk par rakhi rehti hain.

**Un functions ke liye do decorators likho jinka pehla argument role hai.**

`allow(*roles)`: `roles` mein na hone wale role ki call `PermissionError` raise karti hai aur function nahi bulati.

`keep(size)`: haal ki calls ke results yaad rakhta hai.

- Key role ke **baad** wale arguments hain. Role key ka hissa nahi hai.
- Key mil gayi: hit. Function bulaye bina rakha result do; ye key ab sabse haal mein use hui hai.
- Nahi mili: miss. Function bulao. Wo return kare to result rakho; raise kare to kuch mat rakho.
- Zyada se zyada `size` keys rehti hain; sabse purani use wali hat-ti hai. `size` 0 ho to kuch nahi rehta.
- `f.cache_info()` `(hits, misses, keys)` deta hai, jahan `keys` patient naamon ki list hai, sabse purani use wali pehle.

Dono decorators function ka naam rakhte hain, aur `allow` upar aur `keep` neeche ho tab bhi `cache_info` chalna chahiye.

Program likha hua hai. Wo ek function se do darwaze banata hai: `front` mein `@allow` `@keep` ke upar hai, `back` mein `@keep` `@allow` ke upar. Har darwaze ka apna cache hai.
