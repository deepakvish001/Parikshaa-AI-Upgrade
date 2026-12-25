Electricity board meter readings radio se jama karta hai. `n` poles ek tree banate hain jisme pole `1` main office hai, aur baaki har pole `i` se pole `parent[i]` tak ek line hai. Pole `i` ka radio pole `1` ki taraf **zyada se zyada `range[i]` lines upar** tak kisi bhi pole ko message bhej sakta hai. Neeche ya side me nahi bhej sakta.

Reading pole `u` se shuru hoti hai aur pole `v` tak pahunchni chahiye, jo khud `u` hai ya `u` se pole `1` ke raaste par hai. Koi bhi pole message le kar aage bhej sakta hai. **Reading ko `v` tak pahunchane ke liye sabse kam sends batao**, ya `-1` agar ye namumkin hai.

Function `fewestHops(n, parent, range, requests)` likho (Python aur C me: `fewest_hops`) jo har request ke liye ek number lautaye.
