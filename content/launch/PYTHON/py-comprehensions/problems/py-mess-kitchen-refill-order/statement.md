The hostel mess keeps a store register: for each item, how many kilos are left. Every item should have at least `target` kilos.

**Write the function `refill_order(stock, target)`.** `stock` is a dictionary from item name to kilos left. Return a **new dictionary** that holds only the items with fewer than `target` kilos, each mapped to the number of kilos to buy to reach `target`. Keep the items in the order of `stock`. Do not change `stock`.

The program around the function reads the register, calls it for two targets, one after the other, and prints both orders.
