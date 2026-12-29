**Depot ke alawa stations ki saari jodiyon `a < b` par `s(a, b)` ka sum nikaalo.**

- One-way metro me `n` stations aur `m` one-way links hain. Station `1` depot hai.
- Depot se har station tak pahunch sakte hain, aur jo train ek station se nikalti hai wo wahan kabhi wapas nahi aa sakti.
- Depot se do trains chalti hain. Ek station `a` par khatam hoti hai, doosri station `b` par, jahan `a` aur `b` alag hain aur koi depot nahi.
- Station **shared** hai agar dono trains us par jaati hain. Shuru ya aakhri station bhi gina jaata hai, par depot kabhi shared nahi ginte.
- Dono raaste aise chune jaate hain ki shared stations sabse kam hon. Ye ginti `s(a, b)` hai.

Function `sharedStations(n, links)` likho (Python aur C me: `shared_stations`) jo ye sum lautaye.
