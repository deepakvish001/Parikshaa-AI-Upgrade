**Har naye route ke baad sabse bada possible score print karo, aur safe islands ke kitne alag sets ye score dete hain**, modulo `1000000007`.

- `n` islands hain. Island `i` ke khazane ki keemat `a_i` hai. Shuru me koi sea route nahi hai.
- `m` routes ek-ek karke khulte hain, aur har route ke saath theek ek patrol boat aati hai.
- Route ki boat ko us route ke do islands me se kisi ek par anchor karna hai, ya wo khaali padi rahe.
- Island **safe** hai agar wahan kam se kam ek boat anchor hai. **Score** safe islands ke khazanon ka total hai.
- Har naye route ke baad boats dobara hilaayi ja sakti hain.
- Do sets alag hain agar koi island ek me hai aur doosre me nahi; kaunsi boat kahan khadi hai, isse fark nahi padta.

Function `patrolReport(a, routes)` likho (Python aur C me: `patrol_report`) jo har route ke liye ye do numbers lautaye.
