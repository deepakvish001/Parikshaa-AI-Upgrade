The warden of a hostel in Guwahati guesses each room's electricity units from a few columns: fans, lamps, hours. The bill does not follow fans alone or hours alone, but fans **times** hours. So he wants new columns: all products of the old ones.

A product of degree $g$ multiplies $g$ columns, and the same column may be used again. Write it as the list of its column numbers from small to large, counted from 0. With two columns the products up to degree 2 are

$$x_0,\ x_1,\ x_0 x_0,\ x_0 x_1,\ x_1 x_1$$

**The order:** first all products of degree 1, then degree 2, and so on. Inside one degree the lists are in dictionary order: compare the first column number, then the second, and so on. There is no column of ones.

If the switch `once` is 1, each column may be used **at most once** in a product, so $x_0 x_0$ and also $x_0 x_0 x_1$ fall out. A degree above the number of columns then adds nothing.

**Write two functions.**

- `column_products(X, degree, once)`: `X` is a float array of shape `(n, d)`. Return the array of shape `(n, D)` with the $D$ products of degree 1 to `degree` as columns, in the order above. A table may have 20000 rooms and more than 1000 products, so multiplying one number at a time in a plain Python loop takes too long. Do not change `X`.
- `how_many(d, degree, once)`: return $D$ as a whole number. Here `d` may be 1000, so the columns cannot be listed.

The program around your functions reads the cases. Of every table it prints the number of columns, the mean of each column and the last row.
