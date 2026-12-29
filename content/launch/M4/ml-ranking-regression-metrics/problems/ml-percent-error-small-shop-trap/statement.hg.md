Har shop ke rozana sales guesses ke do percent errors nikaalo. 5 packet ki galti 500 bechne wali dukaan ke liye kuch nahi, par 4 bechne wali ke liye badi hai. Ek shop ke liye $y_j$ din $j$ ki asli sale hai aur $p_j$ guess.

**MAPE** mean percent miss hai. $y_j = 0$ wale din ka percent nahi hota, isliye wo **chhod diya** jaata hai. $y_j > 0$ wale $m$ din hon to:

$$\text{MAPE} = \frac{100}{m} \sum_{j:\ y_j > 0} \frac{|p_j - y_j|}{y_j}$$

**WAPE** poori miss hai poori sale ke percent mein. Ye **har** din leta hai, 0 asli sale wale bhi:

$$\text{WAPE} = 100 \cdot \frac{\sum_{j} |p_j - y_j|}{\sum_{j} y_j}$$

**`percent_errors(truth, guess)` likho.** Dono integer matrices hain, har row ek shop aur har column ek din. Har shop ki ek value wale **teen 1-D arrays return karo**: MAPE, usse **chhode gaye dinon ki ginti**, aur WAPE. Jis shop ne kisi din kuch nahi becha uske dono percent `-1` hain. Inputs mat badalna.
