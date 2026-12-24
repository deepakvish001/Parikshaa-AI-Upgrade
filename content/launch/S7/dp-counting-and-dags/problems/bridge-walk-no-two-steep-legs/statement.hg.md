Ek engineer ke paas aadhe bane pul par `n` platforms aur unke beech `m` one-way legs ka map hai. Leg `i` platform `a[i]` se platform `b[i]` tak jaati hai, `len[i]` metre lambi hai, aur `steep[i]` steep leg (seedhi) ke liye `1` aur flat ke liye `0` hai. In legs par chal kar koi chhode hue platform par kabhi wapas nahi aata.

Mazdooron ke paas bhaari auzaar hain, isliye route me **do steep legs ek ke turant baad doosri kabhi nahi** honi chahiye.

**Platform `1` se platform `n` tak ke allowed routes me sabse chhoti lambai batao aur us lambai wale routes ki ginti, modulo `1000000007`.** Do routes alag hain agar unki legs ki list alag hai.

Function `shortestWalk(n, a, b, len, steep)` likho (Python aur C me: `shortest_walk`) jo lambai aur ginti lautaye. Koi allowed route na ho to lambai `-1` aur ginti `0` hai.
