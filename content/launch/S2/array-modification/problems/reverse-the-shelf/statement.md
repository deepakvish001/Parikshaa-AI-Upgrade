Kavya runs a small stationery shop in Bhopal. Each shelf holds a row of boxes, and every box has a price label. New stock always goes in at the right end, so the old boxes sit at the left end and collect dust.

Every Monday Kavya turns each shelf around. The box at the right end moves to the left end, the second box from the right becomes the second from the left, and so on. She works with both hands, one at each end. She swaps two boxes at a time and walks inwards. She never uses a second shelf.

You get `t` shelves. **For each shelf, reverse the order of its boxes and print the new order.**

Write the function `reverseShelf(a)`. It gets the array `a` of prices and changes it **in place**: swap `a[0]` with the last box, `a[1]` with the second-last box, and walk inwards until the two indexes meet. It returns nothing. The program around it reads the input, calls your function for each shelf, and prints the array after the call, on one line with single spaces.

A shelf always has at least 1 box. Two boxes can have the same price, so print every price, repeats too.
