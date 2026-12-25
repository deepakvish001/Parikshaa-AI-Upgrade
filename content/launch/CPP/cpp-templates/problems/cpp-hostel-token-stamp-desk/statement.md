A hostel office hands out numbered tokens. There is one queue for every **kind of item**, and every queue numbers its tokens `1, 2, 3, ...` on its own.

The kinds and their letters are: `int` (a room) `R`, `long long` (a fee) `F`, `char` (a block) `B`, `std::string` (a name) `N`, and every other type `X`. All the other types still have separate queues.

**Write these:**

- `Desk<T>` with `static int take()`, which gives the next token of type `T`, and `static int issued()`, the number of tokens given out for `T`.
- `std::string stamp(const Ts&... items)`: stamps the items from left to right and joins the stamps with one space. A value of type `T` takes a token of `T` and is stamped as its letter and the number, such as `R3`. A pointer `T*` that is not null takes a token from the **same queue as `T`** and gets a `*` in front, such as `*N2`. A null pointer is stamped `lost` and takes no token. With no items, return `-`.
- `constexpr int nameCount<Ts...>()`: how many of the types are `std::string` or `std::string*`.

The program around them is written for you.
