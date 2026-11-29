At a Durga Puja pandal in Kolkata, the committee runs a lucky draw. Every visitor who buys a coupon gets a number, and the coupons are pinned on a long board in the order they were sold: position 1, position 2, and so on. The printing press made mistakes, so **two coupons can carry the same number**.

In the evening the host calls out `q` numbers, one at a time. For each called number, the committee must answer: **at which position on the board is the first coupon with this number?** If no coupon on the board has that number, the answer is **-1**.

Write the function `findTicket(a, x)`. It gets the array `a` of coupon numbers in board order and one called number `x`. It returns the position of the **first** coupon whose number is `x` (box 0 is position 1, box 1 is position 2, and so on), or -1 if there is none. The program around it reads the board, calls your function once for every called number and prints each answer on its own line.

The same number can be called more than once; answer it every time.
