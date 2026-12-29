Rozana page counts ki series ko **habits** mein kaato (padosi dinon ke tukde jo saare din $0, \ldots, n-1$ cover karein), har ek kam se kam `stay` din ka, total cost sabse kam.

Din $s, \ldots, e-1$ wali habit ka cost

$$C(s, e) = \sum_{i=s}^{e-1} (x_i - \bar{x})^2$$

$x_i$ din $i$ ke pages aur $\bar{x}$ is habit ke dinon ka mean. Har cut ka `price`; $k$ habits par:

$$\text{total} = \sum_{\text{habits}} C(s, e) + \text{price} \cdot (k - 1)$$

**`habit_starts(pages, price, stay)` likho.** `pages` poore numbers ka 1-D array hai. Best plan ki **har habit ka pehla din** badhte kram mein (pehla hamesha 0) **aur wo total return karo**.

**Ties.** `0.000001` se kam farak wale totals barabar. Barabar plans mein wo lo jiski **aakhri** habit sabse pehle shuru ho; wo bhi barabar ho to usse pehli habit isi tarah dekho, aur aage. Input mat badalna.
