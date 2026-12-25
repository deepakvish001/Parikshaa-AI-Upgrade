A post office counter offers three services. Each has a fixed charge and a charge for **every started block of 100 grams** (101 grams are 2 blocks):

| Service | fixed | per block |
|---|---|---|
| `POSTCARD` | 6 | 0 |
| `LETTER` | 12 | 3 |
| `PARCEL` | 40 | 8 |

**Write the enum `Service`** with these constants in this order. Each constant keeps its two numbers, and the method `int cost(int grams)` returns the price in rupees.

The program around the enum is written for you. For each item it reads a service name and a weight, finds the constant with `Service.valueOf`, and prints the cost. For a name that is not a constant it prints `unknown`. At the end it goes through `Service.values()` and prints each name with the number of items sent by that service.
