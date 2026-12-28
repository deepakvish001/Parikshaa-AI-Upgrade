Ek broker un flats ki kitaab rakhta hai jo abhi rent par hain. Naya flat rent par jaate hi likha jaata hai, aur family jaane par kaat diya jaata hai. Din bhar log phone karke poochhte hain: "Mere jaise flat ka rent kitna hoga?" Har jawab us line se aana chahiye jo bilkul unhi flats par fit ho jo us pal kitaab mein hain.

Line aam least squares hai, shuruaati weight ke saath: $\hat{y} = w_0 + \sum_j w_j x_j$, jahan $x_j$ flat ka feature $j$ hai. Weights wo hain jo kitaab ke flats par $(y - \hat{y})^2$ ke sum ko sabse chhota karte hain, aur $y$ rent hai.

**`RentBook` class likho**, in methods ke saath:

- `RentBook(d)`: `d` features wale flats ki khaali kitaab;
- `add(x, rent)`: ek flat likho, `x` `d` poore numbers ka 1-D array hai;
- `remove(x, rent)`: ek flat kitaab se kaat do. Bilkul in numbers wala flat kitaab mein hota hai. Agar wo kai baar ho, to unme se sirf ek hatta hai;
- `predict(x)`: `x` features wale flat ka predicted rent return karo. Kitaab mein `d + 1` se kam flats hon to `None` return karo. Kitaab khaali hokar phir bhar bhi sakti hai.

Jab bhi `predict` ke samay kitaab mein `d + 1` ya zyada flats hon, wo line ko ek hi tarah se tay karte hain.

30,000 calls ho sakti hain, aur kitaab mein hazaaron flats. Har sawaal par poori kitaab padhna bahut dheema hai.
