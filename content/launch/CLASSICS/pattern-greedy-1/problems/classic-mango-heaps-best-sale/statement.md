Sell exactly `k` mangoes for the most money, when each price equals the size of its heap. There are `n` heaps. You sell one mango at a time, and each time you may pick any heap that is not empty.

**A mango sells for as many rupees as there are mangoes in its heap at that moment**, counting the mango itself. After the sale the heap is one smaller.

**Find the most money you can get from exactly `k` mangoes.**

For example, from a heap of 5 mangoes the first sale gives 5 rupees, the next 4 rupees, then 3, and so on.

Write the function `mostMoney(heaps, k)` (in Python and C: `most_money`) that returns the total.
