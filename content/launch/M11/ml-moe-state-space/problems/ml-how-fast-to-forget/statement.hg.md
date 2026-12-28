Ek layer `n` words padhti hai. Har word `d` numbers ki ek row hai, har **channel** ka ek number. Har channel ke liye layer `N` memory numbers rakhti hai, isliye uski memory shape (d, N) ki table $H$ hai, jo shuru mein poori zero hai.

Khaas baat: word khud tay karta hai ki wo kitni zor se likha jaaye, memory kaise padhi jaaye, aur purani cheezein kitni tezi se mitein. Word $x$ (`d` numbers ka column) ke liye layer pehle ye nikaalti hai

$$\Delta = \log(1 + \exp(G x + g)), \quad B = U x, \quad C = R x$$

natural logarithm ke saath, number by number. $\Delta$ mein `d` positive **step sizes** hain, har channel ka ek. $B$ aur $C$ mein `N` numbers hain. Phir har channel $i$ aur memory ki har jagah $j$ ke liye, isi kram mein:

$$H_{ij} \leftarrow \exp(-\Delta_i P_{ij})\, H_{ij} + \Delta_i B_j x_i$$

$$y_i = \sum_j C_j H_{ij} + D_i x_i$$

Output $y$ us memory se banta hai jo word likhe jaane ke **baad** hai. $P$ mein mitne ki rates hain; rate 0 ka matlab kuch nahi mitta.

**`read_with_gate(X, G, g, U, R, P, D)` likho.** Shapes hain `X` (n, d), `G` (d, d), `g` (d,), `U` (N, d), `R` (N, d), `P` (d, N) aur `D` (d,). Do arrays return karo: outputs, shape (n, d), aur aakhri word ke baad ki memory, shape (d, N). Inputs ko mat badalna.

$G x + g$ ke numbers 6000 jitne bade ya -6000 jitne chhote ho sakte hain. Jawab phir bhi aam numbers hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
