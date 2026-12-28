Ek lab har recipe ke text ko `d` poore numbers ki row mein badalti hai. Har recipe ke liye app "ye bhi pasand aayega" dikhati hai: sabse milti-julti **doosri** recipe. Ek cook batata hai ki ek chhoti si chutney ki recipe lagbhag har jagah suggest hoti hai.

**`closest_recipe` ko kya karna chahiye.** `X` ki shape `(n, d)` hai, ek row mein ek recipe. Recipes $a$ aur $b$ kitni milti hain, ye unka cosine hai

$$\cos(a, b) = \frac{x_a \cdot x_b}{\|x_a\| \, \|x_b\|}$$

jahan $x_a \cdot x_b$ unke numbers ke products ka jod hai aur $\|x\|$ row ki length hai, yaani uske squares ke jod ka square root. Zeros wali row ka cosine har row ke saath 0 hai. Kuch bhi compare karne se pehle har cosine ko **9 decimals tak round** kiya jaata hai.

Har recipe $a$ ke liye wo recipe $b \ne a$ dhoondo jiska rounded cosine sabse bada ho; kai barabar hon to sabse chhote number wali. Lambai `n` ke do arrays return karo: chuni hui recipes ke numbers, 0 se gine hue, aur rounded cosines.

**Kya dikh raha hai.** Jab saari rows ki length ek jaisi ho, har jawab sahi hota hai. Baaki cases mein kuch "cosines" 1 se upar aate hain, recipe $a$ jitni $b$ se milti hai utni $b$ recipe $a$ se nahi milti, aur chhoti rows bahut baar jeetti hain. Koi shape kabhi galat nahi hoti.

Program chalta hai. **Pata karo kya galat hai aur `closest_recipe(X)` ko theek karo.** `X` ko mat badalna. Baaki program sahi hai.
