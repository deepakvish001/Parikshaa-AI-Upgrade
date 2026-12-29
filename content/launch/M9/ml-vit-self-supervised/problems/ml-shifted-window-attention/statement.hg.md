Aisa attention nikaalo jahan har tile sirf apni window ke andar attend kare, windows shift karke.

Tokens `x` `(H, W, D)` hain. Window `mh` rows by `mw` columns hai, aur `H`, `W` multiples hain. **Shift** `sh`, `sw` wali baadein yahan hain:

- aadi, rows `sh`, `sh + mh`, `sh + 2mh`, … ke theek upar;
- khadi, columns `sw`, `sw + mw`, `sw + 2mw`, … ke theek left.

`0 ≤ sh < mh` aur `0 ≤ sw < mw`. Shift 0 par saare tukde poori windows hain; warna border ke tukde chhote. Aamne saamne ke borders padosi **nahi**.

Har token ke $q_a = x_a W_Q$, $k_a = x_a W_K$, $v_a = x_a W_V$, tables `(D, d)`. Tile `a` row $r_a$, column $c_a$ par hai. Tukde ke andar:

$$s_{ab} = \frac{q_a \cdot k_b}{\sqrt{d}} + \text{bias}[\,r_a - r_b + mh - 1,\; c_a - c_b + mw - 1\,]$$

`a` poochhta hai; `bias` `(2·mh - 1, 2·mw - 1)` hai. `a` ka output uske tukde $P(a)$ par, khud samet:

$$o_a = \sum_{b \in P(a)} \frac{e^{s_{ab}}}{\sum_{g \in P(a)} e^{s_{ag}}} \, v_b$$

**`fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw)` likho.** `(H, W, d)` return karo, har output apni tile ki jagah par. Scores millions mein ja sakte hain, to exponential dhyan se. Inputs ko mat badalna.
