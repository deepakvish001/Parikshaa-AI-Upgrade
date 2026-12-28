Satellite photo mein hazaaron tiles hoti hain. Agar har tile har doosri se pooche, to kaam unki ginti ke square ke saath badhta hai. Isliye baad lagayi jaati hai, aur tile sirf apne **tukde** ke andar ki tiles se poochti hai. Agli layer mein baad doosri jagah hoti hai, taaki khabar purani baad ke paar ja sake.

Photo tokens ki table `x` hai, shape `(H, W, D)`: tiles ki `H` rows aur `W` columns, har ek mein `D` numbers. Window `mh` rows oonchi aur `mw` columns chaudi hai, `H` `mh` ka multiple hai aur `W` `mw` ka. **Shift** `sh`, `sw` batata hai ki baad kahan hai:

- photo ke aar paar, rows `sh`, `sh + mh`, `sh + 2mh`, … ke theek upar, jahan tak photo hai;
- photo mein upar se neeche, columns `sw`, `sw + mw`, `sw + 2mw`, … ke theek baayein, usi tarah.

`0 ≤ sh < mh` aur `0 ≤ sw < mw`. Shift 0 ho to saare tukde poori windows hain. Doosre shift par kinaare ke tukde chhote hote hain. Photo ka baayan aur daayan kinaara padosi **nahi** hain, aur upar aur neeche ka bhi nahi.

Har token ki ek query $q_a = x_a W_Q$, ek key $k_a = x_a W_K$ aur ek value $v_a = x_a W_V$ hai; teeno tables ki shape `(D, d)` hai. Tile `a` row $r_a$ aur column $c_a$ mein hai. Ek hi tukde ki do tiles ka score hai

$$s_{ab} = \frac{q_a \cdot k_b}{\sqrt{d}} + \text{bias}[\,r_a - r_b + mh - 1,\; c_a - c_b + mw - 1\,]$$

Yahan `a` wo tile hai jo poochti hai. Table `bias` ki shape `(2·mh - 1, 2·mw - 1)` hai: window ki do tiles ke beech har mumkin doori ke liye ek seekha hua number. Tile `a` ka output uske tukde $P(a)$ ka mix hai, khud ko milakar:

$$o_a = \sum_{b \in P(a)} \frac{e^{s_{ab}}}{\sum_{g \in P(a)} e^{s_{ag}}} \, v_b$$

**`fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw)` likho.** Shape `(H, W, d)` ka array return karo, har output apni tile ki jagah par. Scores millions mein ho sakte hain, isliye exponential ke saath savdhaan raho. Inputs ko mat badalna.
