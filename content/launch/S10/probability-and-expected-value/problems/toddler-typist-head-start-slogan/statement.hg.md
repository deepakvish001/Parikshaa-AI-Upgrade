Ek typist ka chhota beta `k` keys wale keyboard par haath maar raha hai, keys hain `a`, `b`, ... (pehle `k` letters). Har hit independent hai. `j` number ka letter `c[j] / C` probability se aata hai, jahan `C` saare weights `c` ka sum hai.

Typist chahta hai ki slogan `w` lagataar `len(w)` hits me ban jaaye. Bachcha pehle se ek text `t` ek-ek letter karke type kar chuka hai.

**0 se `t` ki length tak har `i` ke liye batao ki `t` ke pehle `i` letters ke baad, `w` pehli baar banne tak expected kitne aur hits lagenge.** Agar `w` un `i` letters ke andar pehle hi ban chuka hai, to wo number `0` hai.

Jawab ek fraction `P/Q` hai. `P · Q⁻¹ mod 1000000007` print karo.

Function `moreKeys(weights, w, t)` likho (Python aur C me: `more_keys`) jo `len(t) + 1` numbers lautaye.
