Chaar functions likho, sabka naam `bill`, school stationery counter ke chaar tarah ke sale ke liye. Har ek rupees `int` mein lautata hai.

- `bill(int books)`: notebooks, fixed rate `12` rupees har ek.
- `bill(int count, int price)`: `count` cheezein, har ek `price` rupees.
- `bill(double metres)`: chart paper `10` rupees metre. Amount poore rupee par **upar round**.
- `bill(char pack)`: ready pack. `'A'` `50`, `'B'` `90` aur `'C'` `120` rupees.

Program har sale padhta hai, matching types ke arguments se `bill` call karta hai, aur har amount aur phir din ka total print karta hai.
