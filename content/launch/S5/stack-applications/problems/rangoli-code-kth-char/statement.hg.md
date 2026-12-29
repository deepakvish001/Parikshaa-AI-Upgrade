Code me lowercase letter ek dot hai aur `k[...]` andar ka pattern `k` baar dohraata hai; blocks nest ho sakte hain. `2[ab]c` se `ababc`, aur `3[x2[yz]]` se `xyzyzxyzyzxyzyz` banta hai. Pattern bahut bada ho sakta hai: `999[999[999[a]]]` me lagbhag `10^9` dots hain.

**Har code `s` aur position `p` ke liye decode hue pattern ka `p`-th character print karo** (1 se), ya pattern chhota ho to `-`.

- Sirf letters, digits, `[` aur `]`, koi space nahi.
- `k` 1 se 999, aage zero nahi, kai digits ho sakte hain (`12`, `100`), aur hamesha `[` ke theek pehle.
- Har `[` band hota hai, aur block khaali nahi.

`kthChar(s, p)` function likho (Python aur C me: `kth_char`). Pattern mat banao: wo `10^18` se lamba ho sakta hai. Nesting hazaaron gehri hai, isliye recursion nahi, stack use karo. `2 · 10^18` ya usse badi lambai ko `2 · 10^18` hi rakho: har `p` zyada se zyada `10^18` hai.
