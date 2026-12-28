Ek tiffin shop ke paas `n` reviews hain. Har review par khush (1) ya naakhush (0) ka nishaan hai. Maalik ko wo thode se words chahiye jinke hone ka is nishaan se sabse zyada rishta hai.

Ek word ke liye har review ko chaar boxes mein se ek mein rakho:

| | khush | naakhush |
|---|---|---|
| word hai | $a$ | $b$ |
| word nahi hai | $c$ | $d$ |

Review mein word **hai** agar wo kam se kam ek baar aaya ho; paanch baar aane par bhi wo ek hi review hai. Agar word ka nishaan se koi rishta na hota, to ek box mein lagbhag itne reviews hote:

$$E = \frac{\text{row total} \cdot \text{column total}}{n}$$

Word ka score chaaron boxes par jodta hai ki asli ginti $O$, $E$ se kitni door hai:

$$\text{score} = \sum_{\text{4 boxes}} \frac{(O - E)^2}{E}$$

Agar koi bhi row total ya column total 0 ho, to score 0 hai.

**`telling_words(X, happy, k)` likho.** `X` shape `(n, V)` ka integer array hai: `X[i, w]` batata hai ki review `i` mein word `w` kitni baar aaya. `happy` ki shape `(n,)` hai. Har score ko 9 decimals tak round karo, phir length `k` ke teen arrays return karo: word numbers, unke scores aur unki sides. Sabse bada score pehle; round kiye hue scores barabar hon to **chhota word number** pehle. Side `1` hai agar word wale khush reviews ka hissa naakhush walon ke hisse se bada hai, `-1` agar chhota hai, aur `0` agar score 0 hai. Inputs ko mat badalna.
