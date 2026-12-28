Dhalaan par chalti cycle har second naye sire se shuru nahi karti: jo speed pehle se hai, uska ek hissa saath rakhti hai. Training ke steps bhi aisa kar sakte hain.

Yahan loss ek katori jaisa hai jiska sabse neecha point 0 par hai. Coordinate $i$ ki apni dhalaan $k_i$ hai, isliye weights $w$ par uska gradient hai

$$g_i = k_i \cdot w_i$$

Weights ke saath hum ek velocity $v$ rakhte hain, har coordinate ke liye ek number. Wo 0 se shuru hoti hai. Har step ye do kaam isi order mein karta hai:

$$v_i = \text{keep} \cdot v_i + g_i$$

$$w_i = w_i - \text{lr} \cdot v_i$$

Gradient step se **pehle** wale weights par liya jaata hai, aur doosri line **nayi** velocity use karti hai. Gradient poora judta hai: use $1 - \text{keep}$ se multiply nahi karte.

**`ride_down(start, steep, lr, keep, steps)` likho.** `start` aur `steep` length `d` ke 1-D arrays hain. Poora raasta return karo: shape `(steps + 1, d)` ka float array, jisme row 0 `start` hai aur row `j` mein `j` steps ke baad ke weights hain.

`start` whole numbers ka array (integer dtype) bhi ho sakta hai; raasta phir bhi sahi hona chahiye. Inputs ko mat badalna: function ke aas paas ka program ye check karta hai aur badalne par `input changed` print karta hai.
