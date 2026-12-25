A farmer has `n` heaps of mangoes. She sells them one mango at a time, and each time she may pick any heap that is not empty.

The price is odd but simple: **a mango sells for as many rupees as there are mangoes in its heap at that moment**, counting the mango itself. After the sale the heap is one smaller.

She will sell **exactly `k` mangoes**. **Find the most money she can get.**

For example, from a heap of 5 mangoes the first sale gives 5 rupees, the next 4 rupees, then 3, and so on.

Write the function `mostMoney(heaps, k)` (in Python and C: `most_money`) that returns the total.
