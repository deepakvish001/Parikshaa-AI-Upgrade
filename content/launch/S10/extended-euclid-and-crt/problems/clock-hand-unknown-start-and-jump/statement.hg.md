Ek ajeeb ghadi ke gol dial par `m` nishaan hain, `0` se `m − 1` tak. Uski sui kisi nishaan `s` se shuru hoti hai aur har tick par `a` nishaan aage koodti hai, jahan `0 ≤ s < m` aur `0 ≤ a < m`. `s` aur `a` dono bhoole ja chuke hain.

Tumhare paas `n` baar ka dekha hua hai. Sighting `i` kehti hai ki `k_i` ticks ke baad sui nishaan `v_i` par thi, yaani `(s + a·k_i) mod m = v_i`. Sightings kisi khaas kram me nahi hain.

**Wo pairs `(s, a)` gino jo har sighting se mel khaate hain, aur unme sabse chhota possible `s` batao.**

Function `settings(m, k, v)` likho jo ye do numbers lautaye. Agar koi pair mel na khaaye to `0` aur `-1` lautao.
