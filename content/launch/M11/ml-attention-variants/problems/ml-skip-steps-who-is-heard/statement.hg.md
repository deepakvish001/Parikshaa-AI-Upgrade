Layer saste mein door tak dekh sakti hai agar wo **kadam chhode**: `seats` 3 aur `gap` 4 ho, to token khud ko, 4 jagah pehle wale token ko aur 8 jagah pehle wale token ko sunta hai. Aisi kai layers ek ke upar ek hain, har ek ka apna `seats` aur `gap` hai.

Kaun sunai deta hai ye samajhne ke liye saare weights barabar rakhe gaye hain. Jis layer mein $k$ seats aur gap $g$ ho, usme token $i$ ka naya vector in jagahon ke purane vectors ka seedha mean hai

$$i, \; i - g, \; i - 2g, \; \dots, \; i - (k-1)g$$

jo **0 ya zyada** hon. Text se pehle ki jagah hoti hi nahi, aur mean mein nahi gini jaati. Aur kuch nahi hai: na residual raasta, na koi aur layer.

Layer 0 input tokens $x_0, \dots, x_{n-1}$ padhti hai, layer 1 wo padhti hai jo layer 0 ne diya, aur aise hi aage. Ant mein **aakhri** token ka vector aise likha ja sakta hai:

$$y = \sum_{j=0}^{n-1} c_j x_j, \qquad \sum_{j=0}^{n-1} c_j = 1$$

**`who_is_heard(n, seats, gaps)` likho.** `seats` aur `gaps` 1-D integer arrays hain, har layer ka ek number, layer 0 pehle. Do cheezein return karo: kitne input tokens ka $c_j > 0$ hai, aur `n` hisson $100 \cdot c_j$ ka array, percent mein.
