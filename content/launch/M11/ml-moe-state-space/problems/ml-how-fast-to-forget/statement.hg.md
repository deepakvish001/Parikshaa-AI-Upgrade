Aisi state space layer chalao jisme har word khud tay karta hai ki wo kitni taaqat se likha jaaye, memory kaise padhi jaaye, aur purani cheezein kitni tezi se mitein.

Layer `n` words padhti hai, har ek `d` numbers ki row, har **channel** ka ek. Har channel ke liye wo `N` memory numbers rakhti hai, to memory (d, N) shape ki table $H$ hai, shuru me saare zeros. Word $x$ (`d` numbers ka column) ke liye wo pehle ye nikaalti hai

$$\Delta = \log(1 + \exp(G x + g)), \quad B = U x, \quad C = R x$$

natural logarithm ke saath, number dar number. $\Delta$ me `d` positive **step sizes** hain, har channel ka ek. $B$ aur $C$ me `N` numbers hain. Phir har channel $i$ aur har memory jagah $j$ ke liye, isi order me:

$$H_{ij} \leftarrow \exp(-\Delta_i P_{ij})\, H_{ij} + \Delta_i B_j x_i$$

$$y_i = \sum_j C_j H_{ij} + D_i x_i$$

Output $y$ word likhne ke **baad** wali memory use karta hai. $P$ me fading rates hain; rate 0 yaani kuch nahi mitta.

**`read_with_gate(X, G, g, U, R, P, D)` likho.** Shapes: `X` (n, d), `G` (d, d), `g` (d,), `U` (N, d), `R` (N, d), `P` (d, N) aur `D` (d,). **Do arrays return karo:** outputs, shape (n, d), aur aakhri word ke baad ki memory, shape (d, N). Inputs ko mat badalna.

$G x + g$ ke numbers 6000 jitne bade ya -6000 jitne chhote ho sakte hain. Answers phir bhi aam numbers hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
