Ek chess club ke paas bina naam ki purani games hain. Program ko guess karna hai ki `K` members mein se kisne game kheli, aur use sirf opening dikhti hai. Club ke paas un games ka table hai jinka player pata hai: `N[y, x]` member `y` ki opening `x` wali games ki ginti hai. Is table ko poora sach maano: game ka player `y` aur opening `x` hone ka chance hai

$$P(y, x) = \frac{N_{yx}}{\sum_{u,v} N_{uv}}$$

Is table ke do numbers hain:

- `err`: galat guess ka sabse chhota chance jo koi bhi niyam "opening → member" pa sakta hai.
- `H`: opening pata hone par player ki entropy, **bits** mein (log base 2, aur $0 \log 0 = 0$):

$$H = -\sum_{y,x} P(y, x) \log_2 P(y \mid x)$$

Club head office ko sirf `K` aur `H` batata hai, table nahi. Head office `K` members wale **har** aise table ke baare mein sochta hai, kitni bhi openings aur koi bhi chances (sirf poori games nahi), jiska `H` theek yahi ho. In sab mein:

- `low`, `err` ki sabse chhoti possible value hai,
- `high`, `err` ki sabse badi possible value hai.

**`error_facts(N)` likho.** `N` poore numbers ka `(K, R)` float array hai. `H, err, low, high` return karo. Har member ki kam se kam ek game hai, par kisi opening ki ek bhi na ho, ye ho sakta hai; aisi opening kabhi nahi aati. `N` ko mat badalna.
