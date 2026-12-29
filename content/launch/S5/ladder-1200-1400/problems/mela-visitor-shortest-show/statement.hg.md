`n` shows aur `q` visitors hain. Show `i` minute `l[i]` se `r[i]` tak **har minute** chalta hai, dono shamil, yaani uski lambai `r[i] - l[i] + 1` minute hai. Shows overlap kar sakte hain. Visitor `j` minute `t[j]` par aata hai.

Show minute `t` par tab chal raha hai jab `l ≤ t ≤ r`; jo minute `t` par khatam hota hai wo us pal bhi chal raha hai.

**Input ke order me har visitor ke liye uske minute par chal rahe sabse chhote show ki lambai print karo, ya `-1` agar koi show na chal raha ho.**

Jaise shows `1 10`, `3 5` aur `4 8` me minute `4` par teeno chal rahe hain aur sabse chhota `3 5` hai, lambai `3`. Minute `9` par sirf `1 10` chalta hai, lambai `10`.

`shortestShows(shows, times)` function likho (Python aur C me: `shortest_shows`) jo visitors ke order me jawab lautaaye. `100000` shows aur `100000` visitors tak, har visitor ka har show dekhna bahut slow hai.
