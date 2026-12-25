Ek kirana shop chalu bill ko prices ke `vector<int>` mein rakhti hai, har item ek price, counter par rakhne ke kram mein.

**Do functions likho.**
- `int cancelPrice(vector<int>& bill, int p)` har wo item hataata hai jiska price theek `p` hai.
- `int dropCheaper(vector<int>& bill, int m)` har wo item hataata hai jiska price `m` **se kam** hai.

Dono baaki items ko usi kram mein rakhte hain, vector ko chhota karte hain, aur return karte hain ki kitne items hate.

Unke aas paas ka program items jodta hai aur inhe call karta hai. Har call ke baad wo print karta hai: kitne hate, kitne bache, unka total aur aakhri item. Ant mein poora bill print hota hai.
