Write a token desk with one queue for every **type** of item; each queue numbers its tokens `1, 2, 3, ...` on its own.

Letters: `int` `R`, `long long` `F`, `char` `B`, `std::string` `N`, every other type `X`. The other types still have separate queues.

- `Desk<T>` with `static int take()` (the next token of type `T`) and `static int issued()` (tokens given out for `T`).
- `std::string stamp(const Ts&... items)`: stamp the items left to right and join the stamps with one space. A value of type `T` takes a token of `T` and is stamped as letter and number, such as `R3`. A non-null pointer `T*` takes a token from the **same queue as `T`** and gets a `*` in front, such as `*N2`. A null pointer is stamped `lost` and takes no token. With no items, return `-`.
- `constexpr int nameCount<Ts...>()`: how many of the types are `std::string` or `std::string*`.

The rest is written.
