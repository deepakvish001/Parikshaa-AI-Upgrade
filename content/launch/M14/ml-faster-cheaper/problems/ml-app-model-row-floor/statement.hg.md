Weight matrix ko `keep` weights tak prune karo, har row mein kam se kam `r` rakhte hue, aur asar naapo.

**`lighten(W, keep, r, X)` likho.** `W` float array `(m, n)`, `X` `(b, n)`, har row ek input; output $y_i = \sum_j W_{ij} x_j$.

Kaun se weights rehte hain:

1. Har row mein **absolute value** ke hisaab se sabse bade `r` safe hain (tie: chhota column).
2. Baaki mein se sabse bade absolute value wale bhi rehte hain jab tak kul `keep` na ho jaayein (tie: chhoti row, phir chhota column).

Baaki `0` ban jaate hain.

**Teen cheezein return karo:**

- naye weights, ek nayi `(m, n)` array;
- poore `X` par bache multiplications: har hataya weight har input row par ek bachaata hai (rakha weight `0` value ho tab bhi cost leta hai);
- loss: saare $b \cdot m$ outputs par $(y_i - y'_i)^2$ ka mean, $y'$ naye weights se.

Inputs ko mat badalna. Layer mein 400 by 400 weights aur 500 input rows ho sakti hain; saare products par seedha Python loop bahut slow hai.
