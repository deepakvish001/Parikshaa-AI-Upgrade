Har depot ka travel cost aur kai depots rakhne se kitna fayda hua, nikaalo. Stall ka cost uski apne depot se **squared distance** hai, aur har depot apne stalls ke mean par hai.

$x_i$ stall $i$ ki row, $S_j$ depot $j$ ke stalls, $c_j$ unka mean aur $m$ **saare** stalls ka mean:

$$W_j = \sum_{i \in S_j} \|x_i - c_j\|^2 \qquad W = \sum_{j} W_j \qquad T = \sum_{i} \|x_i - m\|^2$$

Depots ne cost ka jitna hissa hataaya:

$$R = 1 - \frac{W}{T}$$

**`travel_bill(stalls, owner, k)` likho.** `stalls` `(n, d)` shape ka float array hai, `owner` `(n,)` shape ka whole-number array, depot numbers `0` se `k - 1`. **`k` bills $W_j$, phir $W$, phir $R$ return karo.** Bina stall wale depot ka bill `0`. Saare stalls ek hi jagah hon to $T$ zero hai aur hamare rule se $R$ `1` hai.
