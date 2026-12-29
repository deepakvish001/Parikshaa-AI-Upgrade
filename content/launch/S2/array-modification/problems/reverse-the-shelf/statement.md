For each of `t` shelves, **reverse the order of its values and print the new order.**

The values are price labels of boxes, left to right.

Write the function `reverseShelf(a)`. It gets the array `a` and changes it **in place**: swap `a[0]` with the last box, `a[1]` with the second-last box, and walk inwards until the two indexes meet. Use no second array. It returns nothing. The surrounding program calls your function for each shelf and prints the array after the call on one line with single spaces.

A shelf always has at least 1 box. 2 boxes can have the same price, so print every price, repeats too.
