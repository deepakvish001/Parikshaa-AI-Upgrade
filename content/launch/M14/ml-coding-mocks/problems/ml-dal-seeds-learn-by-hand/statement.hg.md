Ek hidden layer wale classifier ko gradients ki ulti disha mein chalkar train karo, gradients khud nikaalkar (koi autograd library nahi).

**`train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps)` likho.** `x` mein `n` seeds, har ek ke `d` measurements; `y` unki kism, 0 se `c - 1`. `h` hidden numbers hain.

$$H = \tanh(X W_1 + b_1), \quad S = H W_2 + b_2, \quad P_{ij} = \frac{\exp(S_{ij})}{\sum_{k} \exp(S_{ik})}$$

$b_1$, $b_2$ har row mein judte hain. Natural log ke saath:

$$J = -\frac{1}{n} \sum_{i=1}^{n} \log P_{i, y_i} + \frac{\lambda}{2} \left( \|W_1\|^2 + \|W_2\|^2 \right)$$

$\|W\|^2$, $W$ ke saare numbers ke squares ka jod hai; $b_1$, $b_2$ par penalty nahi.

Ek **step** saare `n` seeds use karta hai: abhi ke weights par chaaron arrays ke liye $J$ ke gradients nikaalo, phir chaaron ek saath update: array minus `rate` guna uska gradient.

**Do cheezein return karo:**

1. `steps + 1` losses ka array: pehle step se pehle, step 1 ke baad, aur aage;
2. aakhri step ke baad sahi chhaante seeds ka share. $S$ mein sabse bade score wali kism lo; sabse bade se $10^{-7}$ tak neeche wale scores barabar, aur sabse chhoti kism chuno.

Kuch shuruaati weights bade hain: `nan` ya `inf` nahi aana chahiye. Inputs ko mat badalna.
