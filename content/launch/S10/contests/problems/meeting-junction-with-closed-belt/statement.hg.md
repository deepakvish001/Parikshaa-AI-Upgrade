Har sawaal ke liye wo junction chuno jahan ek branch ke saare parcels sabse kam kharche me jama hon.

- Junctions `n` nodes ka tree hain. Junction `1` intake hai. Baaki har junction `i` ka parent `par[i]` intake ke zyada paas hai. Junction `i` par `w[i]` parcels hain.
- `v` ki **branch** matlab `v` aur uske neeche ke saare junctions.

`q` independent sawaal `(v, u)` hain. `v` ki branch ke saare parcels ek junction par jaane hain. Agar `u` `0` nahi hai, to `u` ki branch (`v` ki branch ke andar, `u ≠ v`) band hai: uske parcels ignore, aur wo meeting place nahi ho sakta.

Meeting junction `m` ka cost: har gine hue parcel se `m` tak ke belts ki ginti ka sum.

**Sabse kam cost wala meeting junction batao.** Tie ho to `v` se sabse kam belts wala lo. Wo `v` ki branch me ho aur band branch me nahi.

Function `meetingJunctions(n, q, par, w, v, u)` likho (Python aur C me: `meeting_junctions`) jo `q` jawab kram me lautaye.
