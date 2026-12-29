Gino ki saare paudhon ko do kyaariyon mein baantne ke kitne tareekon mein mean ka gap asli gap jitna ya zyada aata hai.

**`lucky_gap(a, b)` likho.** `a` aur `b` 1-D integer arrays hain: do asli kyaariyon mein heights (millimetres). $N = n_a + n_b$ paudhon mein se har wo batwara lo jisme pehli kyaari mein $n_a$ hon, sab barabar mumkin. Paudhe alag-alag hain, barabar height hone par bhi.

$$\text{gap} = \left| \frac{\text{sum of bed 1}}{n_a} - \frac{\text{sum of bed 2}}{n_b} \right|$$

**Do numbers return karo:** un splits ki ginti jinka gap asli se **kam se kam utna bada** ho (asli split samet), aur wo ginti bata saare splits. Ginti exact honi chahiye: barabar gap bhi ginta hai. Inputs ko mat badalna.
