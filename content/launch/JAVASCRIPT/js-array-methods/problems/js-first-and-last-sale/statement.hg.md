Dukaan har customer ke sawaal ka ek record likhti hai: kaunsa item poocha aur kitni quantity biki. Quantity `0` ka matlab item stock mein nahi tha, isliye wo record **sale nahi hai**.

**Function `lookUp(sales, item)` likho.** `sales` `{ item, qty }` objects ka array hai, sabse purana pehle. `{ first, last }` object return karo:

- `first` `item` ki sabse purani sale hai: **`sales` wala wahi object**, copy nahi. Sale na ho to `null`.
- `last` `item` ki sabse nayi sale ka `sales` mein index hai (`0` se), ya `-1` agar koi nahi.

`sales` ko badlo mat: har sawaal mein wahi array use hota hai.

Program har sawaal ke liye `first` ki position (`1` se), uski `qty`, aur `last + 1` print karta hai. Sale na ho to `never` print karta hai.
