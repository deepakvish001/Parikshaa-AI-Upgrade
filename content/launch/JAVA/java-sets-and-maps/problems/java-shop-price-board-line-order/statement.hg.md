Class `PriceBoard` likho: har item ki ek line, nayi lines neeche, aur **kabhi bhi** post hue har item ka record.

- `void post(String item, int price)`: naye item ki line neeche. Board par pehle se ho to **line wahi**, sirf price badle.
- `void drop(String item)`: line hatao; na ho to kuch nahi.
- `void renew(String item)`: line neeche le jao; na ho to kuch nahi.
- `int price(String item)`: price, ya `-1`.
- `List<String> top(int k)`: upar se pehli `k` lines `item=price` (kam hon to sab).
- `List<String> record(int k)`: kabhi post hue pehle `k` items, **pehli** baar post hone ke order mein; drop aur renew yahan kuch nahi badalte.
