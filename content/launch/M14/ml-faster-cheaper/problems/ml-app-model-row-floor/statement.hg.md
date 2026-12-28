Ek parcel company ka phone app ek layer chalata hai jiske weights $W$ ki shape `(m, n)` hai. `n` numbers ki input row $x$ ke liye wo `m` outputs deta hai, $y_i = \sum_j W_{ij} x_j$. Battery bachane ke liye $m \cdot n$ weights mein se sirf `keep` reh sakte hain; baaki `0` ho jaate hain.

Kaunse rehte hain:

1. Har row mein sabse badi **absolute value** wale `r` weights safe hain. Tie mein chhota column safe hai.
2. Jo weights safe nahi hain, unmein se sabse badi absolute value wale bhi rehte hain, jab tak kul `keep` weights na ho jaayein. Tie mein pehle chhoti row, phir chhota column.

**`lighten(W, keep, r, X)` likho.** `W` `(m, n)` shape ka float array hai aur `X` `(b, n)` shape ka float array, har row ek input. Teen cheezein return karo:

- naye weights, `(m, n)` shape ka ek naya array;
- poore `X` par bachi hui multiplications: jo weight nahi rehta, wo har input row par ek bachata hai. Jo weight rehta hai, uski multiplication lagti hai, chahe uski value `0` ho;
- loss, yaani saare $b \cdot m$ outputs par $(y_i - y'_i)^2$ ka mean, jahan $y'$ naye weights ke outputs hain.

Inputs ko mat badalna. Ek layer mein 400 by 400 weights aur 500 input rows ho sakti hain; un saare products par plain Python loop bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
