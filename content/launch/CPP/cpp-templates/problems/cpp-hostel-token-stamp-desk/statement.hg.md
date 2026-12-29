Token desk likho jisme har item **type** ki apni queue ho; har queue apne tokens `1, 2, 3, ...` alag se number karti hai.

Letters: `int` `R`, `long long` `F`, `char` `B`, `std::string` `N`, baaki har type `X`. Baaki types ki bhi alag queues hain.

- `Desk<T>`: `static int take()` (type `T` ka agla token) aur `static int issued()` (`T` ke diye tokens).
- `std::string stamp(const Ts&... items)`: items left se right stamp karo aur stamps ek space se jodo. Type `T` ki value `T` ka token leti hai aur letter plus number banta hai, jaise `R3`. Non-null pointer `T*` **`T` wali hi queue** se token leta hai aur aage `*` lagta hai, jaise `*N2`. Null pointer `lost` stamp hota hai aur token nahi leta. Item na ho to `-`.
- `constexpr int nameCount<Ts...>()`: kitne types `std::string` ya `std::string*` hain.

Baaki likha hua hai.
