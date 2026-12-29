Kai temperatures par word scores ko chances me badlo. Chhota temperature $T$ text generator ko saavdhaan banata hai, bada use himmati banata hai.

$T > 0$ ke liye word $i$ ki chance hai

$$p_i = \frac{\exp(s_i / T)}{\sum_{j} \exp(s_j / T)}$$

jahan $s_i$ word $i$ ka score hai aur sum saare words par chalta hai.

$T = 0$ par sirf **sabse zyada** score wale words ko chance milti hai. Kai words ka sabse zyada score same ho to wo chance **barabar** baant te hain, aur baaki sabko 0.

**`word_chances(scores, temps)` likho.** `scores` `n` length ka 1-D float array hai, `temps` `k` length ka 1-D float array. **`(k, n)` shape ka array return karo:** row `r` me temperature `temps[r]` par saare words ki chances. Scores bahut bade ho sakte hain, positive ya negative; phir bhi answer sahi hona chahiye.
