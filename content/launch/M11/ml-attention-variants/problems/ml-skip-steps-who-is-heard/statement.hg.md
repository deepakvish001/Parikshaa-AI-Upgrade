Nikaalo ki dilated attention ki stacked layers se kaunse input tokens **aakhri** token tak pahunchte hain, aur kitne hisse ke saath.

Layer **skip** karti hai: `seats` 3 aur `gap` 4 ho to token khud ko, 4 jagah pehle wale aur 8 jagah pehle wale token ko sunta hai. Aisi kai layers ek ke upar ek hain, har ek ke apne `seats` aur `gap`.

Saare weights barabar hain. $k$ seats aur gap $g$ wali layer me token $i$ ka naya vector in jagahon ke purane vectors ka saada mean hai

$$i, \; i - g, \; i - 2g, \; \dots, \; i - (k-1)g$$

jo **0 ya zyada** hain. Text se pehle ki jagahen maujood nahi aur mean me nahi gini jaati. Aur koi hissa nahi: na residual path, na doosri layers.

Layer 0 input tokens $x_0, \dots, x_{n-1}$ padhti hai, layer 1 layer 0 ka diya hua, aur aage aise hi. Ant me aakhri token ka vector aise likha ja sakta hai

$$y = \sum_{j=0}^{n-1} c_j x_j, \qquad \sum_{j=0}^{n-1} c_j = 1$$

**`who_is_heard(n, seats, gaps)` likho.** `seats` aur `gaps` 1-D integer arrays hain, har layer ka ek number, layer 0 pehle. **Do cheezein return karo:** kitne input tokens ka $c_j > 0$ hai, aur `n` shares $100 \cdot c_j$ percent me wala array.
