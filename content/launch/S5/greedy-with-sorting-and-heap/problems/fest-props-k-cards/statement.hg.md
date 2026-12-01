School ka annual day azaadi ki ladaai par ek natak hai, aur Ananya props committee ki head hai. Wo committee ke paise, `M` rupaye, aur `n` alag props ki list lekar Chandni Chowk ke wholesale market jaati hai: ek charkha, lalteinein, gatte ka printing press, waghairah.

Prop `i` `p[i]` rupaye ka hai. Dukaandaaron ki association ne school ko `k` **discount cards** bhi diye hain. Ek card sirf ek prop par use ho sakta hai, aur tab wo prop `c[i]` rupaye ka padta hai (`c[i] ≤ p[i]`). Har card ek baar use ho sakta hai, aur ek prop par zyada se zyada ek card. Ananya ko har prop zyada se zyada ek chahiye.

**Har trip ke liye print karo ki Ananya `M` rupaye se zyada kharch kiye bina zyada se zyada kitne alag props khareed sakti hai.**

Wo cards bina use kiye chhod sakti hai. Agar sabse sasta prop bhi bahut mehenga hai, to jawab 0 hai.

`t` trips hain (test cases). Function `mostProps(p, c, k, M)` likho (Python aur C me: `most_props`) jo ek trip ka jawab lautaye. `5·10^4` tak props ke saath, khareede props aur use hue cards par table bahut slow hai. Paisa jud kar `2^31` paar karta hai: 64-bit integers lo.
