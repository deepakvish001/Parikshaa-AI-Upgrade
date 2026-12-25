Railway coach mein seats `1` se `n` tak hain. Uska chart `n` characters ki string hai: free seat ke liye `.`, warna passenger ka capital letter. Ek family ek request mein kai seats book ya cancel karti hai. Request **poori ho ya bilkul na ho**, beech mein kuch bhi bigde.

**Class `Chart` likho:**
- `Chart(int n)`: saari seats free;
- `const string& seats() const`: chart;
- `int sold() const`: li hui seats ki ginti;
- `void book(const vector<int>& list, const string& names, Printer& printer)`: seat `list[i]` `names[i]` ko milti hai;
- `void cancel(const vector<int>& list, Printer& printer)`: list ki seats free ho jaati hain.

Dono list ko order mein chalte hain. Har entry ke liye:
1. aisi seat na ho to `std::out_of_range` throw karo;
2. seat li hui ho (`book` mein) ya free ho (`cancel` mein), is request ki pehli entries ko gin kar, to `std::logic_error` throw karo;
3. `printer.print(seat)` call karo, jo throw kar sakta hai.

Kuch bhi throw ho to chart aur `sold()` bilkul request se pehle jaise hone chahiye, aur exception bina badle caller tak pahunchni chahiye. Jo tickets print ho chuke wo print hi rehte hain; printer unhe ginta hai.

Class ke aas paas ka program likha hua hai. Wo printer ko chuni hui call par jam karata hai, aur har request ke baad result, chart, biki seats aur ab tak print hue tickets print karta hai.
