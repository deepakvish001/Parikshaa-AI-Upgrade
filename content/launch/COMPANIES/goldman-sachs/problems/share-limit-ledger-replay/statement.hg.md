Ek college investment club ek company ke shares me trade karta hai. Uske ledger me `n` orders hain. Positive number `v` matlab "`v` shares kharido", negative matlab "`-v` shares becho", aur `0` kuch nahi karta.

Club ke paas kabhi `0` se kam ya `L` se zyada shares nahi ho sakte. Isliye order **jitna ho sake utna hi** fill hota hai: buy tab rukta hai jab holding `L` ho jaye, sale tab rukti hai jab holding `0` ho jaye. Us order ka bacha hua hissa hamesha ke liye drop ho jata hai.

Tumhe `q` requests diye gaye order me handle karni hain:
- `1 i v` — order `i` ka record galat tha: ab se wo `v` hai.
- `2 l r x` — maano club ke paas `x` shares hain aur phir sirf orders `l, l+1, ..., r` isi order me chalte hain.

**Har type 2 request ke liye batao ki end me club ke paas kitne shares hain.** Aisa replay ledger me kuch nahi badalta.

Function `replayLedger(limit, orders, requests)` likho (Python aur C me: `replay_ledger`) jo jawab lautaye. Ek request chaar numbers ki hai; type 1 me aakhri number `0` hai.
