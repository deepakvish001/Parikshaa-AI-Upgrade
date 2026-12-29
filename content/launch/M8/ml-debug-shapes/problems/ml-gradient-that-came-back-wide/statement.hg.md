Us function mein **bug dhoondho** jo broadcasting ke baad gradient ko array ke apne shape mein wapas laata hai.

Layer $y = a \odot b + c$ nikaalti hai ($\odot$ entry by entry multiply), jahan `a`, `b`, `c` ke shapes alag ho sakte hain. NumPy shapes ko **right** end se milata hai; left ka missing axis size 1 gina jaata hai, aur size 1 wala axis stretch hota hai. To `(2, 1)`, `(3)` aur `()` se `(2, 3)` shape ka result aata hai, jahan `()` ek akela number hai.

Aage ki layers `y` ke shape ka `G` wapas deti hain, jisme $\partial L / \partial y$ hai. Program $\partial L / \partial a$, $\partial L / \partial b$ aur $\partial L / \partial c$ print karta hai, har ek apne array ke shape mein:

$$\frac{\partial L}{\partial a_p} = \sum_{q} G_q \, \frac{\partial y_q}{\partial a_p}$$

jahan $q$ `y` ki saari entries par chalta hai. Main program `G * b`, `G * a` aur `G` nikaalta hai, sab `y` ke shape mein, aur har ek ko `a`, `b` ya `c` ke shape mein laane ke liye `fit_back(wide, shape)` call karta hai. Main program sahi hai.

**Kya dikhta hai.** Har gradient ka shape sahi hai, aur total bhi. 3 rows ki table ke neeche `(4)` ya `(1, 4)` shape achha seekhta hai. `(3, 1)` shape ka row factor bakwaas seekhta hai: uski ek entry hilao to loss gradient ke mutabik nahi hilta.

**Dhoondho kya galat hai aur `fit_back(wide, shape)` theek karo.** `shape` tuple hai, khaali bhi ho sakta hai. Theek isi shape ka array return karo aur `wide` ko mat badalna.
