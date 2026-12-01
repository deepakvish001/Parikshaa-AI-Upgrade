Kabir is at a book fair in Kolkata. He has a gift voucher of 515 rupees. It works only if he buys exactly 2 books and uses all of it. The stall has 10 books, and the price list is sorted from low to high. Which 2 books should he pick?

He could try every pair. That is 45 pairs for 10 books, but about 5 · 10^9 for 10^5 books.

There is a smarter way. Put one finger on the cheapest book and one on the costliest. Add the 2 prices. If the sum is too small, move the left finger right. If it is too big, move the right finger left. Each step rules out 1 book for good, so there are at most n - 1 steps.

That is the **two pointers** idea. 2 indexes walk over the data, and each step moves one of them in a fixed direction. Neither pointer goes back, so the total work is O(n).

The idea has many forms: a pair with a given sum, removing duplicates in place, merging 2 sorted lists, and 3 numbers that add up to a target. This chapter covers them all. It also proves why no pair is missed.
