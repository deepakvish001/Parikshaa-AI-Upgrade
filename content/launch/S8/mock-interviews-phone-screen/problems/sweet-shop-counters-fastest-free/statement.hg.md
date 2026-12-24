Ek mithai ki dukaan me `c` billing counters hain. Counter `j` ko **har item** ke liye `speed[j]` second lagte hain. Customers aane ke kram me **ek hi line** me khade hote hain. Customer `i` second `arrive[i]` par `items[i]` items lekar aata hai.

Line me sabse aage wala customer counter khaali hote hi chala jaata hai. Us waqt kai counters khaali hon to wo **sabse chhoti `speed`** wala (sabse tez) chunta hai, aur speed barabar ho to chhota counter number. Jo counter kisi second par kaam khatam karta hai wo usi second par khaali hai. Chuna hua counter `items × speed` second busy rehta hai.

**Batao aakhri bill kis second par khatam hota hai, aur kis counter ne sabse zyada customers sambhale** (barabari ho to chhota number).

Function `billingDay(c, speed, arrive, items)` likho (Python aur C me: `billing_day`) jo ye do values lautaye.
