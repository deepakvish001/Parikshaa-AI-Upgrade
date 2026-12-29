Flats ki kitaab rakho aur rent aisi least-squares line se predict karo jo us waqt kitaab mein maujood flats par hi fit ho.

Line mein starting weight hai: $\hat{y} = w_0 + \sum_j w_j x_j$, jahan $x_j$ flat ka feature $j$ hai. Weights kitaab ke flats par $(y - \hat{y})^2$ ka jod sabse chhota karte hain, $y$ rent hai.

**Class `RentBook` likho** in methods ke saath:

- `RentBook(d)`: `d` features wale flats ki khaali kitaab;
- `add(x, rent)`: ek flat likho, `x` `d` poore numbers ka 1-D array hai;
- `remove(x, rent)`: ek flat kaato. Theek in numbers wala flat kitaab mein hai. Wo kai baar ho to sirf ek jaata hai;
- `predict(x)`: features `x` wale flat ka predicted rent return karo. Kitaab mein `d + 1` se kam flats hon to `None` return karo. Kitaab khaali hokar phir bhar sakti hai.

Jab bhi `predict` `d + 1` ya zyada flats ke saath call ho, wo line theek ek tarike se tay karte hain.

30,000 calls aur kitaab mein hazaaron flats ho sakte hain. Har sawaal par poori kitaab dekhna bahut slow hai.
