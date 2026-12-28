Kahani likhne wala ek program `n` words mein se har ek ko score deta hai. **Temperature** $T$ naam ka knob scores ko chances mein badalta hai: chhota $T$ program ko sambhal kar chalata hai, bada $T$ use himmat wala banata hai.

$T > 0$ ke liye word $i$ ka chance hai

$$p_i = \frac{\exp(s_i / T)}{\sum_{j} \exp(s_j / T)}$$

jahan $s_i$ word $i$ ka score hai aur sum saare words par chalta hai.

$T = 0$ par sirf **sabse zyada** score wale words ka chance hota hai. Agar kai words ka score sabse zyada aur barabar ho, to wo chance **barabar** baant lete hain, aur baaki sabko 0 milta hai.

**`word_chances(scores, temps)` likho.** `scores` length `n` ka 1-D float array hai, `temps` length `k` ka 1-D float array. Shape `(k, n)` ka array return karo: row `r` mein temperature `temps[r]` par saare words ke chances hain. Scores bahut bade ho sakte hain, positive ya negative; jawab phir bhi sahi hona chahiye.
