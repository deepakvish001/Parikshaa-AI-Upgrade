Player-by-opening counts ki table se entropy, best mumkin error, aur us entropy wali kisi bhi table ke errors ki range nikaalo.

**`error_facts(N)` likho.** `N` whole numbers ka `(K, R)` float array: `N[y, x]` member `y` ke opening `x` wale games hain (entropy log base 2, mein). Game ka chance

$$P(y, x) = \frac{N_{yx}}{\sum_{u,v} N_{uv}}$$

- `err`: "opening → member" kisi bhi rule ka sabse chhota galat guess ka chance.
- `H`: opening pata hone par player ki entropy, **bits** mein ($0 \log 0 = 0$):

$$H = -\sum_{y,x} P(y, x) \log_2 P(y \mid x)$$

`K` members wali **har** table, kitne bhi openings aur koi bhi chances (sirf whole games nahi) jisme theek yahi `H` ho:

- `low`: sabse chhota mumkin `err`,
- `high`: sabse bada mumkin `err`.

**`H, err, low, high` return karo.** Har member ka kam se kam ek game hai; kisi opening ka koi nahi ho sakta aur wo kabhi hoti hi nahi. `N` ko mat badalna.
