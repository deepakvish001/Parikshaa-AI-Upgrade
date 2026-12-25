A market app shows prices of `n` shops. Fetching the price of a shop is slow, so it is done **only when somebody first asks** for that shop, and then remembered. Many customers, each a thread, may ask at the same moment.

**Write the class `PriceBook`** with the constructor `PriceBook(int n, Loader& loader)` and the method `int price(int shop)`, for shops `0` to `n - 1`.

- `loader.load(shop)` returns the price. It must succeed **at most once** per shop in one `PriceBook`.
- `load` may throw `std::runtime_error`. That caller gets the same exception from `price`, nothing is remembered, and a later or waiting caller tries `load` again.
- Every other caller gets the loaded price.

A new day makes a new `PriceBook`, which starts empty. The rest of the program is written for you.
