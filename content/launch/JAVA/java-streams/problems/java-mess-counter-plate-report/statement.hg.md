`record Order(String counter, List<String> dishes)` ke saath `static List<String> counterReport(List<Order> orders)` likho. `n` orders hain, aur order mein **koi dish nahi** bhi ho sakti.

Kam se kam ek order wale har counter ki ek line, counters alphabetical order mein:
`counter orders plates menu`

- `orders`: us counter ke orders.
- `plates`: wahan serve hui dishes (repeat bhi ginti).
- `menu`: wahan serve hui **alag** dishes, alphabetically sorted, commas se judi; koi na ho to `-`.
