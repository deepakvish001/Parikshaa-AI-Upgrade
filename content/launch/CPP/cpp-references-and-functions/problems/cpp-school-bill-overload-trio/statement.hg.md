School ke stationery counter par chaar tarah se bikri hoti hai, aur clerk har ek ko `bill` hi kehta hai. **Ye chaar functions likho**, sabka naam `bill`, aur har ek `int` mein rupaye return kare:

- `bill(int books)`: notebooks, har ek ka fixed rate `12` rupaye.
- `bill(int count, int price)`: `count` cheezein, har ek `price` rupaye ki.
- `bill(double metres)`: chart paper, `10` rupaye per metre. Amount ko poore rupaye tak **upar round** karte hain.
- `bill(char pack)`: bana hua pack. Pack `'A'` `50` ka, `'B'` `90` ka aur `'C'` `120` rupaye ka hai.

Inke aas paas ka program har sale padhta hai, sahi types ke arguments ke saath `bill` call karta hai, har amount print karta hai aur phir din ka total.
