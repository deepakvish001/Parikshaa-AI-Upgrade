A kirana chain from Indore wants to use each shop's monthly sales in a model, but only their **order** should matter, not the rupees. So every old shop gets a **seat** from 0 to 1.

Put the $n$ old shops in rising order of sales, at places $0, 1, \dots, n - 1$. Shops with **equal** sales share the average of their places. With $r$ as this place,

$$\text{seat} = \frac{r}{n - 1}$$

If there is only one old shop, its seat is `0.5`.

Now new shops open in Ujjain. They get seats on the same ladder, and the seats of the old shops do not move. A new shop with sales $x$ gets

- the seat of the old shops with exactly the same sales, if there are any;
- `0` if $x$ is below all old sales, and `1` if it is above all of them;
- otherwise, with $a < x < b$ the nearest old sales on each side, the value at $x$ on the straight line from $(a, \text{seat}(a))$ to $(b, \text{seat}(b))$.

**Write `give_seats(old, new)`.** Both are 1-D integer arrays. Return two float arrays: the seats of the old shops and the seats of the new shops, each in the order of the input. Do not change the inputs. One case can have 40,000 old and 40,000 new shops.

The program around your function reads the cases and prints the results.
