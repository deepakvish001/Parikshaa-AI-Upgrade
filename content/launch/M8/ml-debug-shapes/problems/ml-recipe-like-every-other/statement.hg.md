Us function mein **bug dhoondho** jo har text vector ke liye sabse milta julta **doosra** vector dhoondhta hai.

**`closest_recipe(X)` ko** aise kaam karna chahiye. `X` ka shape `(n, d)` hai, har text ki ek row. Rows $a$ aur $b$ kitni milti hain, ye unka cosine hai

$$\cos(a, b) = \frac{x_a \cdot x_b}{\|x_a\| \, \|x_b\|}$$

jahan $x_a \cdot x_b$ unke numbers ke products ka sum hai aur $\|x\|$ row ki length hai, uske squares ke sum ka square root. Zeros wali row ka har row se cosine 0 hai. Compare karne se pehle har cosine **9 decimals tak round** hota hai.

Har row $a$ ke liye sabse bade rounded cosine wali row $b \ne a$ dhoondho; tie mein sabse chhota number. `n` lambai ke do arrays return karo: chune hue row numbers, 0 se gine hue, aur rounded cosines.

**Kya dikhta hai.** Saari rows ki length same ho to har jawab sahi. Warna kuch "cosines" 1 se upar aate hain, $a$, $b$ jitna nahi milta jitna $b$, $a$ se milta hai, aur chhoti rows bahut zyada jeet-ti hain. Koi shape kabhi galat nahi.

**Dhoondho kya galat hai aur `closest_recipe(X)` theek karo.** `X` ko mat badalna. Baaki program sahi hai.
