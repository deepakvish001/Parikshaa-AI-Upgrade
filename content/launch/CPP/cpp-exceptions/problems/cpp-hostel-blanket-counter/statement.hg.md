Hostel ke store mein `stock` blankets hain. Students kuch blankets maangte hain, aur warden ka program galat request ko mana kare, par band na ho.

**Do functions likho.**

`int giveBlankets(int stock, int ask)` `ask` blankets dene ke baad bache blankets return karta hai. Ye throw karta hai:
- `std::invalid_argument`, message `count must be positive`, jab `ask` 0 ya usse kam ho;
- warna `std::out_of_range`, message `only S left` (`S` stock hai), jab `ask` `stock` se zyada ho.

`std::string serve(int& stock, int ask)` `giveBlankets` ko call karta hai. Success par naya stock rakhta hai aur `left S` return karta hai. Exception aaye to use **const reference se catch** karta hai, stock waisa hi rakhta hai, aur `refused: ` ke baad exception ka message return karta hai.

Type `1` ki request `serve` use karti hai. Type `2` ki request ek check hai: program khud tumhara `giveBlankets` call karta hai, print karta hai ki kis type ki exception aayi, aur stock kabhi nahi badalta.
