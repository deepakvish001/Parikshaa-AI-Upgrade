Ganguly Sweets in Kolkata packs rosogolla for orders big and small, from one family to a whole company's festival gifts. The shop has three kinds of boxes:

- a **big box** that holds exactly **12** sweets;
- a **medium box** that holds exactly **6** sweets;
- a **small cup** that holds **1** sweet.

The packer always works **greedily, biggest box first**: he fills as many big boxes as he can, then as many medium boxes as he can with what is left, and puts every remaining sweet in its own small cup. A box is never half full.

For example, 47 sweets fill 3 big boxes (36 sweets). The 11 left fill 1 medium box, and the last 5 go into 5 small cups: 9 boxes in all.

**For every order, print how many boxes of each kind it needs, and how many boxes in all.**

Write the function `packOrders(orders)`. It gets the array of orders (the number of sweets in each) and returns, for every order in the same order, four numbers: the big boxes, the medium boxes, the small cups and the total. The program around it reads the input and prints one line per order.

An order can be 0 sweets: then every count is 0. An order can also be as big as `10^18` sweets, which does not fit in a 32-bit `int`.
