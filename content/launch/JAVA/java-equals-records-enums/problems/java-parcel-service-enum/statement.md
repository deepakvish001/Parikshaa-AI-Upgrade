Write the enum `Service` with these constants in this order. Each keeps its two numbers, and `int cost(int grams)` returns the price in rupees: the fixed charge plus a charge for **every started block of 100 grams** (101 grams are 2 blocks).

| Service | fixed | per block |
|---|---|---|
| `POSTCARD` | 6 | 0 |
| `LETTER` | 12 | 3 |
| `PARCEL` | 40 | 8 |

The program reads a service name and weight per item, finds the constant with `Service.valueOf`, and prints the cost, or `unknown` if the name is not a constant. At the end it goes through `Service.values()` and prints each name with its number of items.
