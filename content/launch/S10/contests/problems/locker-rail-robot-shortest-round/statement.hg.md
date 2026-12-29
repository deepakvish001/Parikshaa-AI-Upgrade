Seedhi rail par robot ko har parcel wale locker tak jaana hai. Uske sabse chhote walk ki expected lambai nikaalo.

- Robot apne dock, point `s`, se shuru karta hai.
- `n` lockers hain. Locker `i` point `x[i]` par hai aur usme parcel `p[i]` percent probability se hai, baaki se independent.
- Shuru me robot ko pata chal jaata hai kis locker me parcel hai, aur wo un sab par **kam se kam chal kar** jaata hai.
- Aakhri parcel lekar wahin ruk sakta hai; wapas aana zaroori nahi.
- Point `a` se point `b` jaane ka kharcha `|a - b|` hai.

**Walk ki expected lambai nikaalo**, modulo `998244353`. Use fraction `P / Q` maan kar `P · Q^(-1)` modulo `998244353` print karo, jahan `Q^(-1)` `Q` ka modular inverse hai.

Function `expectedWalk(n, s, x, p)` likho (Python aur C me: `expected_walk`) jo ye number lautaye.
