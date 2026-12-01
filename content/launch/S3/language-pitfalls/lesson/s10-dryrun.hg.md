Yahan ek vector badalta hai, aur dekhne wali cheez iterator `it` hai. Program `35 72 18 90 40` se 40 ke neeche ka har score hatata hai aur har step par 1 line chhapta hai.

Erase par khaali jagah ke baad ke elements 1 jagah left khisakte hain, aur `erase` us element ka iterator lautata hai jo andar aaya. To us step me `++it` nahi hona chahiye: agla element pehle se `it` ke neeche hai. Keep par loop `++it` se aage badhta hai. Java yahi `Iterator` par `it.remove()` se karta hai.

Highlight wala cell wahi hai jahan `it` point karta hai. End me `it` `end()` tak pahunchta hai aur kisi cell ko point nahi karta.
