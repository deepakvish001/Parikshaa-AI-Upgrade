Ek maal wali naav lambi nadi par chalti hai. Din mein ek baar kinare par khada aadmi likhta hai ki wo kitne kilometre door hai, par uski reading moti moti hoti hai, aur kohre wale din use kuch nahi dikhta. Baad mein maalik ko **har** din ki sabse bharose wali position chahiye, poori diary dekh kar: pehle ke din bhi aur baad ke din bhi.

Itna pata hai. $N(c, s)$ ka matlab hai normal (ghanti jaisa) curve, jiska centre $c$ aur **variance** $s$ hai.

- Day 1 par position $x_1 \sim N(\text{x0}, \text{px})$ hai aur speed $v_1 \sim N(\text{v0}, \text{pv})$ hai.
- Har agle din $x_{i+1} = x_i + v_i$ aur $v_{i+1} = v_i + e_i$, jahan $e_i \sim N(0, q)$.
- Day $i$ ki sighting $z_i = x_i + g_i$ hai, jahan $g_i \sim N(0, r)$.

Ye saare random hisse ek doosre se independent hain.

**`trace_boat(z, x0, v0, px, pv, q, r)` likho.** `z` 1-D float array hai jisme har din ki ek jagah hai, aur bina sighting wale din par `nan`. Do cheezein return karo:

1. ek array jisme har din ke $x_i$ ki expected value ho, `z` ki **saari** sightings jaante hue;
2. jitni sightings hui, un sabki joint density ka natural logarithm, dekhi hui values par. Agar ek bhi nahi hai, to ye `0` hai.

$N(c, s)$ ki density $z$ par ye hai

$$\frac{1}{\sqrt{2 \pi s}} \exp\left(-\frac{(z - c)^2}{2 s}\right)$$

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
