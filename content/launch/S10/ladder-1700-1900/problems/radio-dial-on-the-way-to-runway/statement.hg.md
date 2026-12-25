Ek plane ko junction `1` se junction `n` ke runway tak taxi karna hai. `m` two-way taxiways hain. Taxiway `i` `u` aur `v` ko jodti hai, `t` seconds leti hai, aur control tower use radio channel `f` par dekhta hai.

Pilot kisi taxiway par tabhi chal sakta hai jab radio dial us ke channel par ho. Shuru me dial `s` par hai. Dial ko **upar** ghumane me har channel number ke liye `up` seconds lagte hain, aur **neeche** ghumane me har channel number ke liye `down` seconds. Dial kisi bhi junction par ghumaya ja sakta hai.

**Junction `n` tak pahunchne ka sabse kam total time batao, chalana aur ghumana dono milakar.** Agar plane wahan pahunch hi nahi sakta, to jawab `-1` hai.

Function `fastestTaxi(n, s, up, down, edges)` likho (Python aur C me: `fastest_taxi`), jahan har taxiway `(u, v, t, f)` hai.
