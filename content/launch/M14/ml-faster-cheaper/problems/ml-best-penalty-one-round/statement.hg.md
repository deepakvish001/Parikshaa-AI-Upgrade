Ek parcel company trip ke baare mein `p` numbers dekh kar delivery ka time guess karti hai. Guess $w \cdot x$ hai, koi constant term nahi. Penalty $\lambda > 0$ aur kuch trips ke liye weights $w$ wo hain jo ise sabse chhota banate hain:

$$\sum_i (y_i - w \cdot x_i)^2 + \lambda \sum_j w_j^2$$

Pehla sum sach mein sum hai, mean nahi. Penalty ko sahi se parakhne ke liye **har trip ki baari bahar baithne ki** aati hai: trip `i` ko bahar rakho, baaki $n - 1$ trips se usi $\lambda$ ke saath $w$ nikalo, aur usse trip `i` guess karo. Us guess ko $g_i$ kaho. $\lambda$ ka **outside error** hai

$$E(\lambda) = \frac{1}{n} \sum_{i=1}^{n} (y_i - g_i)^2$$

`n = 1` ho to seekhne ko kuch nahi bachta, isliye $w$ poora zero hai.

**`outside_errors(X, y, lams)` likho.** `X` ka shape `(n, p)` hai, `y` ka `(n,)`, aur `lams` mein `m` penalties kisi bhi kram mein hain. Sabse achhi penalty aur `m` outside errors ka array `lams` ke kram mein return karo. Sabse achhi penalty **list mein pehli** wo hai jiska error sabse chhote error se `0.000001` ke andar ho. `p`, `n` se bada ho sakta hai. Inputs ko mat badalna.

1500 trips aur 100 penalties ho sakti hain. Weights 150,000 baar seekhna bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
