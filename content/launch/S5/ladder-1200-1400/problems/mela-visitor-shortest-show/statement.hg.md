Kota ka Dussehra mela kai din chalta hai, aur uska stage kabhi aaraam nahi karta. Organisers ke paas `n` shows ki list hai: kathputli, jaadu, Ramleela ke drishya, mimicry. Show `i` **minute `l[i]` se minute `r[i]` tak har minute** chalta hai, dono shaamil. To uski lambai `r[i] - l[i] + 1` minute hai. Shows overlap kar sakte hain: kai stage hain.

Mele me `q` visitors aate hain. Visitor `j` minute `t[j]` par pahunchta hai. Har visitor jaldi me hai aur wo **sabse chhota** show dekhna chahta hai jo uske pahunchne ke minute par chal raha ho. Show minute `t` par chal raha hai jab `l ≤ t ≤ r`; jo show minute `t` par khatam hota hai wo minute `t` par ab bhi chal raha hai.

**Har visitor ke liye, input ke kram me, uske minute par chal rahe sabse chhote show ki lambai print karo. Agar us waqt koi show nahi chal raha, to `-1` print karo.**

Udaharan ke liye, shows `1 10`, `3 5` aur `4 8` ke saath, minute `4` par aaya visitor teeno me se koi bhi dekh sakta hai; sabse chhota `3 5` hai, lambai `3`. Minute `9` par aaye visitor ko sirf `1 10` chalta milta hai, lambai `10`.

Function `shortestShows(shows, times)` likho, jo visitors ke kram me jawab lautata hai. Python aur C me naam `shortest_shows` hai. `100000` tak shows aur `100000` tak visitors ke saath, har visitor ko har show dekhne dena bahut hi dheema hai.
