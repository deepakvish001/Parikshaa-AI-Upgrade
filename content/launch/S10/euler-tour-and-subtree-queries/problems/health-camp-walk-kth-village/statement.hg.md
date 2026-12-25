Ek pahadi ilake me `n` gaon hain. Gaon `1` me aspatal hai, aur baaki har gaon `v` se ek sadak `parent[v]` tak upar jaati hai, to sadkein ek tree banati hain. Shuru me saari sadkein khuli hain.

Har din ek health team gaon `1` se chalti hai. Gaon me wo pehle wahan camp lagati hai, phir uski khuli sadkon se ek-ek karke neeche jaati hai, **chhota gaon number pehle**, aur ek sadak ke peechhe ka sab kuch khatam karke hi agli leti hai. Camps ke kram me gaon **aaj ka chakkar** banate hain. Band sadak ke peechhe wala gaon chakkar me nahi hota.

`q` events hote hain:

- `1 v`: `v` se `parent[v]` wali sadak badalti hai: khuli sadak band ho jaati hai, band sadak khul jaati hai.
- `2 k`: **aaj ke chakkar me `k`-va gaon kaun sa hai?** Agar chakkar me `k` se kam gaon hain to `-1` do.

Function `campStops(n, parent, events)` likho (Python aur C me: `camp_stops`) jo type 2 ke har event ke liye ek jawab lautaye.
