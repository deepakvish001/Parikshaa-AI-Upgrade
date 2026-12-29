You get the length of `t` auto rides in km. **For each ride, print its fare in rupees.** The fare has three parts, called **slabs**:

- The **first 2 km** cost a flat **30** rupees. A ride of 1 km or 2 km costs exactly 30.
- Each km **from km 3 to km 10** costs **15** rupees more.
- Each km **after km 10** costs **12** rupees more.

So a ride of exactly 2 km is still in the flat slab, and a ride of exactly 10 km still pays 15 for its last km. Rides are always a whole number of km.

Write it with two functions:

- `fare(km)` returns the fare of one ride of `km` kilometres;
- `solve()` handles one test case: it reads one ride and prints `fare(km)`. Your `main` reads `t` and calls `solve()` `t` times.
