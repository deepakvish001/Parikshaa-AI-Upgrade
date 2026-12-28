Ek delivery robot colony ki har jagah ke liye ek andaaza rakhta hai: parcel dene tak **kitne minute bache hain**. Seekhne ke liye wo trip ke khatam hone ka intezaar nahi karta. Har ek move ke baad wo ek andaaza theek karta hai.

Ek move `(s, r, z)` hai: robot jagah $s$ se nikla, $r$ minute lage, aur ab jagah $z$ par hai. Agar $z$ `-1` hai, to parcel de diya gaya: trip khatam aur aage kuch nahi bacha. Agla move phir nayi trip ka hai.

Andaaze $V$ **us pal** jaise hain, unke saath move ka surprise hai

$$d = r + \gamma \, V[z] - V[s]$$

jahan trip ke ant par $V[z]$ ko 0 maana jaata hai, aur $\gamma$ baad mein aane wale minutes ka weight hai. Phir sirf $s$ ka andaaza badalta hai, surprise ke $\alpha$ hisse se:

$$V[s] \leftarrow V[s] + \alpha \, d$$

**`learn_minutes(start, moves, alpha, gamma)` likho.** `start` whole numbers ka 1-D array hai (integer dtype), jisme pehle andaaze hain. `moves` shape `(n, 3)` ka integer array hai, usi kram mein jisme moves hue. Aakhri move ke baad ke andaaze return karo, aur saare moves par $|d|$ ka average. Inputs ko mat badalna.
