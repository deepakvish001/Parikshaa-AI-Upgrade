Replace monthly sales by a **seat** from 0 to 1 that keeps only their order, learnt from the old shops and applied to new ones.

Put the $n$ old shops in rising order of sales, at places $0, 1, \dots, n - 1$. Shops with **equal** sales share the average of their places. With $r$ as this place,

$$\text{seat} = \frac{r}{n - 1}$$

If there is only one old shop, its seat is `0.5`.

New shops get seats on the same ladder, and old seats do not move. A new shop with sales $x$ gets

- the seat of the old shops with exactly the same sales, if there are any;
- `0` if $x$ is below all old sales, and `1` if above all of them;
- otherwise, with $a < x < b$ the nearest old sales on each side, the value at $x$ on the straight line from $(a, \text{seat}(a))$ to $(b, \text{seat}(b))$.

**Write `give_seats(old, new)`.** Both are 1-D integer arrays. **Return two float arrays:** the seats of the old shops and of the new shops, each in the order of the input. Do not change the inputs. One case can have 40,000 old and 40,000 new shops.
