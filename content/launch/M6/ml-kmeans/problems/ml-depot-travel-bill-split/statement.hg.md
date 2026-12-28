Har depot apne chai stalls ke mean par khada hai. Ek stall ka travel cost uske depot tak ka **squared distance** hai. Maalik do baatein poochta hai: har depot ka kharch kitna hai, aur kai depots hone se kitna faayda hua?

Maano $x_i$ stall $i$ ki row hai, $S_j$ depot $j$ ke stalls, $c_j$ $S_j$ ki rows ka mean, aur $m$ **saare** stalls ka mean. Tab

$$W_j = \sum_{i \in S_j} \|x_i - c_j\|^2 \qquad W = \sum_{j} W_j \qquad T = \sum_{i} \|x_i - m\|^2$$

$W_j$ ek depot ka bill hai, $W$ poora bill, aur $T$ wo bill jo tab aata jab beech ka ek hi depot saare stalls ka kaam dekhta. Depots ne cost ka jitna hissa hataya wo hai

$$R = 1 - \frac{W}{T}$$

**`travel_bill(stalls, owner, k)` likho.** `stalls` float array hai, shape `(n, d)`, `owner` whole numbers ka array hai, shape `(n,)`, jisme depot numbers `0` se `k - 1` tak hain. Pehle `k` bills $W_j$ return karo, phir $W$, phir $R$. Jis depot ka koi stall nahi uska bill `0` hai. Agar saare stalls ek hi jagah par hain, to $T$ zero hai aur hamare rule se $R$ `1` hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
