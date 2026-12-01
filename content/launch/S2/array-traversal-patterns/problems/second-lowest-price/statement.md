Kabir wants to buy a new cycle before school opens. He walks through the cycle market in Ludhiana and writes down the price of the same model at `n` shops. He has learnt one thing from his elder sister: the shop with the lowest price is always sold out. So he plans to buy at the **second lowest** price.

Prices are compared as numbers, not as shops. If three shops ask the same lowest price, that price is still only the lowest one. The second lowest price is the lowest price that is **strictly higher** than the lowest.

**Print the second lowest distinct price, or `NONE` if every shop asks the same price.**

Write the function `secondLowest(a)`. It gets the array `a` of prices and returns the second lowest distinct price, or `-1` if there is none. The program around it reads the input and prints your answer, or the word `NONE` when your function returns `-1`. Try to do it in **one walk** over the array, with two variables.

There is at least 1 shop. With only 1 shop, or when all prices are equal, print `NONE`.
