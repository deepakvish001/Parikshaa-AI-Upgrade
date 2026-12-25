Ek dukaan mein price board hai. Har item ki ek line hai, aur nayi lines neeche judti hain. Maalik un sab items ka record bhi rakhta hai jo **kabhi bhi** post hue.

**Class `PriceBoard` likho.**
- `void post(String item, int price)`: jo item board par nahi hai use neeche nayi line milti hai. Jo pehle se hai wo **apni line par rehta hai**, sirf price badalta hai.
- `void drop(String item)` line hata deta hai. Line na ho to kuch nahi.
- `void renew(String item)` line ko sabse neeche le jaata hai. Line na ho to kuch nahi.
- `int price(String item)` price deta hai, ya `-1`.
- `List<String> top(int k)` upar se pehli `k` lines `item=price` ke roop mein deta hai (kam hon to sab).
- `List<String> record(int k)` ab tak post hue pehle `k` items deta hai, unki **pehli** posting ke order mein. Drop ya renew se ye nahi badalta.

Commands padhne wala program likha hua hai.
