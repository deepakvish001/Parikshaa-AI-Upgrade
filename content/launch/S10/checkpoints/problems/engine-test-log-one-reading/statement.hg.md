Test stand par ek engine har second ek letter likhta hai: uski vibration class. Poora test length `n` ki string `log` hai.

Healthy engine **har `p` second me dohrata hai**: dekhe ja rahe hisse `log[l..r]` me second `i` aur `i + p` ki readings barabar hoti hain, jab dono hisse ke andar hon. Engineer ko pata hai ki sensor ne **zyada se zyada ek reading** galat likhi ho sakti hai.

**Har sawaal `l r p` ke liye batao ki `log[l..r]` ke andar zyada se zyada ek letter badalkar kya wo hissa har `p` second me dohra sakta hai.** Sawaal log ko nahi badalte. Seconds `1` se gine jaate hain.

Function `checkLog(log, queries)` likho (Python aur C me: `check_log`) jo har query `(l, r, p)` ke liye `true` ya `false` lautaye.
