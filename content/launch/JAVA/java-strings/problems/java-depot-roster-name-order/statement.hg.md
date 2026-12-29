Drivers ke naamon ke aas paas ke spaces hatao aur capital-small ko ignore karke naamon ka order banao.

Input mein har space `_` likha jaata hai; program tumhara code call karne se pehle use wapas space bana deta hai.

**`clean` aur class `RosterOrder` likho.**

- `clean(raw)` naam ke dono sire ke spaces hata kar naam lautata hai.
- `RosterOrder` ek `Comparator<String>` hai: dono naamon ke saare letters small karke `compareTo` se compare karo. Agar tab wo same hon, to jaise likhe hain waise `compareTo` se compare karo (to `Ravi`, `ravi` se pehle aata hai).

Baaki program likha hua hai. Wo har saaf naam ko ek `TreeSet` mein daalta hai jo tumhara order use karta hai, isliye do naam tabhi ek entry hote hain jab tumhara order `0` lautaye. Wo entries ki ginti, ` | ` se jode hue naam, aur number `first.compareTo(last)` print karta hai.
