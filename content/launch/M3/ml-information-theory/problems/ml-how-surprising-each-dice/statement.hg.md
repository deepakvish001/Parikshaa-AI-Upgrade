Meera ke purane board game ka dice ajeeb hai: kuch faces baar baar aate hain, kuch mushkil se. Wo use kai baar phenkti hai aur har face ko ginti hai. $N$ throws mein jis face ki ginti $c_i$ hai, uska **share** $p_i = c_i / N$ hai.

Aam face dekh kar kuch khaas pata nahi chalta. Kam aane wala face dikhe to wo khabar hai. Is **surprise** ko hum **bits** mein naapte hain, base 2 ke logarithm se:

$$s_i = \log_2 \frac{1}{p_i}$$

Share $1/2$ wale face ka surprise 1 bit hai, share $1/4$ wale ka 2 bits, aur jo face hamesha aata hai uska 0 bits. **Ek throw ka average surprise** har face ko uske share ke hisaab se ginta hai:

$$H = \sum_{i:\ p_i > 0} p_i \cdot s_i$$

**`face_surprise(counts)` likho.** `counts` poore numbers ka 1-D array hai. Do cheezein return karo: har face ke surprise ka float array, aur number $H$. Jo face kabhi nahi aaya uska koi surprise nahi: uski jagah `-1.0` rakho aur use $H$ mein mat jodo. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
