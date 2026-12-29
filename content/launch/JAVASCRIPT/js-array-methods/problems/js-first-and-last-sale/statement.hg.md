**Function `lookUp(sales, item)` likho** jo ek item ki pehli aur aakhri sale dhoondhe.

`sales` `{ item, qty }` objects ka array hai, sabse purana pehle. Quantity `0` wale record ka matlab item stock mein nahi tha, isliye wo **sale nahi hai**.

`{ first, last }` object return karo:

- `first` `item` ki sabse purani sale hai: **`sales` wala wahi object**, copy nahi. Sale na ho to `null`.
- `last` `item` ki sabse nayi sale ka `sales` mein index hai (`0` se), ya `-1` agar koi nahi.

`sales` ko badlo mat: har sawaal mein wahi array use hota hai.

Program har sawaal ke liye `first` ki position (`1` se), uski `qty`, aur `last + 1` print karta hai. Sale na ho to `never` print karta hai.
