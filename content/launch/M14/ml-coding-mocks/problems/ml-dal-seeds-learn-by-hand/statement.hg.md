**Interviewer:** "Ek mill mein kai tarah ki dal mil jaati hai, aur ek chhote network ko seeds phir se chhaantne hain. Diye gaye shuru ke weights se use train karo. Slopes khud nikaalo; koi library nahi jo ye tumhare liye kar de."

$X$ mein `n` seeds hain, har ek ke `d` naap, aur `y` mein har seed ki kism hai, 0 se `c - 1` tak. Network mein ek hidden layer hai jisme `h` numbers hain:

$$H = \tanh(X W_1 + b_1), \quad S = H W_2 + b_2, \quad P_{ij} = \frac{\exp(S_{ij})}{\sum_{k} \exp(S_{ik})}$$

$b_1$ aur $b_2$ har row mein jodte hain. Loss, natural log ke saath, ye hai

$$J = -\frac{1}{n} \sum_{i=1}^{n} \log P_{i, y_i} + \frac{\lambda}{2} \left( \|W_1\|^2 + \|W_2\|^2 \right)$$

Yahan $\|W\|^2$ matlab $W$ ke saare numbers ke squares ka sum. Dono rows $b_1$ aur $b_2$ penalty mein nahi hain.

Ek **step** saare `n` seeds use karta hai. Wo abhi ke weights par chaaron arrays ke liye $J$ ke slopes nikaalta hai, aur phir chaaron ko ek saath hilata hai: har array mein se `rate` guna uske slopes ghata do.

**`train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps)` likho.** Do cheezein return karo:

1. `steps + 1` losses $J$ ka array: pehle step se pehle, step 1 ke baad, aur aise hi aakhri step ke baad tak;
2. aakhri step ke baad `n` seeds mein se kitna hissa sahi chhaanta gaya. Network wo kism chunta hai jiska score $S$ mein sabse bada hai. Jo scores sabse bade se zyada se zyada $10^{-7}$ neeche hain wo uske barabar maane jaate hain, aur barabar walon mein sabse chhoti kism chuni jaati hai.

Inputs ko mat badalna. "Mere kuch shuru ke weights bade hain. Mujhe `nan` ya `inf` nahi dekhna."
