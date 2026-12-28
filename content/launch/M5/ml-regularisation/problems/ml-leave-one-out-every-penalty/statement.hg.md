Ek darzi customer ke naap se guess karti hai ki kurte mein kitna kapda lagega. Uske paas purane orders kam hain, isliye wo unmein se kuch bhi testing ke liye alag nahi rakh sakti. Iske badle wo baari baari har order ko test karti hai: **ek** order chhupao, baaki sab se seekho, chhupe hue ka guess lagao.

Penalty $\lambda$ aur chhupi row $i$ ke liye wo base $b$ aur weights $w$ nikalo jo ise sabse chhota karen (base par penalty nahi lagti, aur penalty wahi number rehti hai, rows kitni bhi bachen):

$$\sum_{j \ne i} (y_j - b - x_j \cdot w)^2 + \lambda \|w\|^2$$

Yahan $x_j$, `X` ki row $j$ hai (ek order ke naap), $y_j$ us order mein laga kapda hai, aur $\|w\|^2$ weights ke squares ka sum hai.

Row $i$ ki **galti** $m_i = y_i - b - x_i \cdot w$ hai, inhi $b$ aur $w$ ke saath, jinhone row $i$ kabhi nahi dekhi. Har penalty ke liye use do numbers chahiye:

$$\frac{1}{n} \sum_{i=1}^{n} m_i^2 \qquad \text{aur} \qquad \max_i |m_i|$$

**`leave_one_out(X, y, lams)` likho.** `X` ki shape `(n, d)` hai, `y` ki shape `(n,)`, aur `lams` mein `L` penalties hain. Shape `(L, 2)` ka array return karo: har penalty ke liye, diye gaye kram mein, mean squared galti aur sabse badi galti ka size. Inputs ko mat badalna.

1,000 rows aur 200 penalties par 200,000 models seekhne padenge. Unhe ek ek karke seekhne ka samay nahi hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
