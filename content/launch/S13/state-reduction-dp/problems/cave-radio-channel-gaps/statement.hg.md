Ek cave system me `n` caves hain jo `n - 1` tunnels se jude hain, aise ki kisi bhi do caves ke beech theek ek raasta hai. Rescue teams har cave me ek radio set lagati hain aur use ek channel par set karti hain. Channels poore numbers `1, 2, 3, ...` hain, upar koi seema nahi, aur alag caves same channel use kar sakte hain.

- Cave `v` ka set channel `c` par `power[v] · c` units power leta hai.
- Tunnel se jude do caves ek doosre ko disturb karte hain. `gap` number wali tunnel ke liye uske dono ends ke channels me **kam se kam** `gap` ka farak hona chahiye.

Jo caves seedhe jude nahi hain wo ek doosre ko disturb nahi karte.

**Saare radio sets ka sabse kam total power batao.**

Function `leastPower(n, power, tunnels)` likho (Python aur C me: `least_power`) jo ye total lautaye.
