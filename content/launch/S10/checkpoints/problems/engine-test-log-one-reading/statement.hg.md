Har query ke liye batao ki zyada se zyada ek letter badalkar log ka hissa har `p` second me dohra sakta hai ya nahi.

- Log length `n` ki string `log` hai. Seconds `1` se.
- Hissa `log[l..r]` **har `p` second me dohrata** hai agar seconds `i` aur `i + p` ke letters barabar hon, jab dono hisse me hon.
- Hisse me zyada se zyada ek reading galat ho sakti hai.

**Har `l r p` ke liye batao ki `log[l..r]` me zyada se zyada ek letter badalne se wo har `p` second me dohrata hai ya nahi.** Queries log nahi badalti.

Function `checkLog(log, queries)` likho (Python aur C me: `check_log`) jo har query `(l, r, p)` ka `true` ya `false` lautaye.
