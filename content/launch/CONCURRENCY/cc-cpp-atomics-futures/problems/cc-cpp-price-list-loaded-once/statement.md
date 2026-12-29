**Write the class `PriceBook`** with the constructor `PriceBook(int n, Loader& loader)` and the method `int price(int shop)`, for shops `0` to `n - 1`. Loading is slow, so a price is loaded **only when somebody first asks**, then remembered. Many threads may ask at the same moment.

- `loader.load(shop)` returns the price. It must succeed **at most once** per shop in one `PriceBook`.
- `load` may throw `std::runtime_error`. That caller gets the same exception from `price`, nothing is remembered, and a later or waiting caller tries `load` again.
- Every other caller gets the loaded price.

A new day makes a new `PriceBook`, which starts empty. The rest of the program is written for you.
