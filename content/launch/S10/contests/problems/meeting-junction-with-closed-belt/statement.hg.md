Ek courier hub ki sorting belts ek tree banati hain jisme `n` junctions hain. Junction `1` intake hai. Baaki har junction `i` ek belt se apne parent `par[i]` se juda hai, jo intake ke zyada paas hai. Junction `i` par `w[i]` parcels ruke hain. `v` ki **branch** matlab `v` aur uske neeche ke saare junctions.

Tumhe `q` independent sawaal `(v, u)` milte hain. `v` ki branch ke saare parcels ek junction par ikattha karne hain. Agar `u` `0` nahi hai, to `u` ki branch (`v` ki branch ke andar, aur `u ≠ v`) repair ke liye band hai: uske parcels gine nahi jaate, aur wahan meeting nahi ho sakti. Meeting junction `m` ki cost, har gine gaye parcel aur `m` ke beech ki belts ki ginti ka jod hai.

**Har sawaal ke liye sabse kam cost wala meeting junction batao.** Agar kai junctions ki cost sabse kam ho, to `v` se sabse kam belts wala lo. Meeting junction `v` ki branch me hona chahiye aur band branch me nahi.

Function `meetingJunctions(n, q, par, w, v, u)` likho (Python aur C me: `meeting_junctions`) jo `q` jawab kram se lautaye.
