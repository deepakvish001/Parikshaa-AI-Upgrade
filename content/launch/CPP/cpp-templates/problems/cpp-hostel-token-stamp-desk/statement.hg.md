Hostel office numbered tokens deta hai. Har **item ke kind** ki apni line hai, aur har line apne tokens `1, 2, 3, ...` khud ginti hai.

Kinds aur unke letters: `int` (room) `R`, `long long` (fee) `F`, `char` (block) `B`, `std::string` (naam) `N`, aur har doosra type `X`. Baaki saare types ki lines phir bhi alag alag hain.

**Ye likho:**

- `Desk<T>` jisme `static int take()` type `T` ka agla token de, aur `static int issued()` `T` ke diye gaye tokens ki ginti.
- `std::string stamp(const Ts&... items)`: items ko left se right stamp karta hai aur stamps ko ek space se jodta hai. Type `T` ki value `T` ka token leti hai aur uska letter aur number milta hai, jaise `R3`. Jo pointer `T*` null nahi hai wo **`T` wali hi line** se token leta hai aur aage `*` lagta hai, jaise `*N2`. Null pointer `lost` stamp hota hai aur token nahi leta. Koi item na ho to `-` lautao.
- `constexpr int nameCount<Ts...>()`: types mein se kitne `std::string` ya `std::string*` hain.

Inke aas paas ka program likha hua hai.
