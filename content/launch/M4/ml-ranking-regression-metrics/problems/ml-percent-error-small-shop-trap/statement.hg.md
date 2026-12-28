Indore ki ek biscuit company guess karti hai ki har dukaan har din kitne packets bechegi. 5 packets ka miss 500 bechne wali dukaan ke liye kuch nahi, par 4 bechne wali ke liye bahut hai. Isliye miss aksar percent mein diya jaata hai. Ek dukaan ke liye $y_j$ din $j$ ki asli sale hai aur $p_j$ guess.

**MAPE** percent miss ka mean hai. Jis din $y_j = 0$ ho, uska percent nahi banta, isliye wo din **chhod diya jaata hai**. Jin dinon mein $y_j > 0$ hai, wo $m$ hain:

$$\text{MAPE} = \frac{100}{m} \sum_{j:\ y_j > 0} \frac{|p_j - y_j|}{y_j}$$

**WAPE** poora miss hai, poori sale ke percent mein. Isme **har** din aata hai, asli sale 0 wale din bhi:

$$\text{WAPE} = 100 \cdot \frac{\sum_{j} |p_j - y_j|}{\sum_{j} y_j}$$

**`percent_errors(truth, guess)` likho.** Dono integer matrices hain, ek row ek dukaan aur ek column ek din. Teen 1-D arrays return karo, har dukaan ki ek value: MAPE, usse **chhode gaye dinon ki ginti**, aur WAPE. Jis dukaan ne kisi din kuch nahi becha, uske dono percent `-1` hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
