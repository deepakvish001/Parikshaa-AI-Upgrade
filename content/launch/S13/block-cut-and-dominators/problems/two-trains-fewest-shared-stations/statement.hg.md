Ek one-way metro me `n` stations aur `m` one-way links hain. Station `1` depot hai. Depot se har station tak pahunch sakte hain, aur jo train ek station se nikalti hai wo wahan kabhi wapas nahi aa sakti.

Har subah depot se do trains chalti hain. Ek ki daud station `a` par khatam hoti hai, doosri ki station `b` par, jahan `a` aur `b` alag hain aur dono me se koi depot nahi. Station **shared** hai agar dono trains us par jaati hain. Daud ka shuru ya aakhri station bhi gina jaata hai, par khud depot ko kabhi shared nahi ginte.

Jodi `a, b` ke liye planner dono raaste aise chunta hai ki shared stations ki ginti sabse kam ho. Is ginti ko `s(a, b)` kaho.

**Depot ke alawa stations ki saari jodiyon `a < b` par `s(a, b)` ka sum nikaalo.**

Function `sharedStations(n, links)` likho (Python aur C me: `shared_stations`) jo ye sum lautaye.
