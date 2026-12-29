Wo pairs `(s, a)` gino jo clock ki sui ki har sighting se match karte hain.

- Gol dial par `m` marks hain, `0` se `m − 1`.
- Sui mark `s` se shuru hoti hai aur har tick par `a` marks aage jump karti hai, `0 ≤ s < m` aur `0 ≤ a < m`. Dono anjaan hain.
- `n` sightings hain. Sighting `i` kehti hai ki `k_i` ticks ke baad sui mark `v_i` par thi: `(s + a·k_i) mod m = v_i`.
- Sightings kisi khaas order me nahi hain.

**Har sighting se match karne wale pairs `(s, a)` gino, aur unme sabse chhota mumkin `s` batao.**

Function `settings(m, k, v)` likho jo dono numbers lautaye. Koi pair match na kare to `0` aur `-1` lautao.
