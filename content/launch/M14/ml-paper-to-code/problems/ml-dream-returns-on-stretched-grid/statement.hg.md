Neeche diye do losses ko unke text se dobara banao, unke gradients ke saath. Ek hi setting 0.01 ke reward par bhi chale aur 10,000 ke reward par bhi.

### Setup

Ek world model $H$ steps ke $B$ sapne dekhta hai. Har sapne ke har step $t = 0, \dots, H - 1$ ke liye wo dabaya hua reward $m_t$ aur ek continue logit $e_t$ deta hai. Critic $H + 1$ states $t = 0, \dots, H$ mein har ek ke liye $K$ logits deta hai. Actor har step $t < H$ ke liye $A$ logits deta hai, aur $a_t$ wo action hai jo liya gaya. Log natural hain. $\text{softmax}(l)_k = \exp(l_k) / \sum_j \exp(l_j)$.

### Method

**Squashing.** Do functions ek doosre ko palat dete hain, aur sign bachaate hain:

$$\text{symlog}(x) = \text{sign}(x) \cdot \log(|x| + 1)$$

$$\text{symexp}(x) = \text{sign}(x) \cdot (\exp(|x|) - 1)$$

Reward $r_t = \text{symexp}(m_t)$ hai, aur aage chalne ka chance $c_t = 1 / (1 + \exp(-e_t))$ hai.

**Grid.** Critic $K$ bins par jawab deta hai jo 0 ke paas ghane aur bahar door door hain. $k = 0, \dots, K - 1$ ke liye:

$$b_k = \text{symexp}(-Z + \frac{2 Z \cdot k}{K - 1})$$

State ki value bins ka mean hai, $v_t = \sum_k q_{t,k} \cdot b_k$, jahan $q_t$ uske $K$ logits ka softmax hai.

**Returns.** Sapne ke ant se peeche ki taraf, $R_H = v_H$ ke saath:

$$R_t = r_t + \gamma \cdot c_t \cdot ((1 - \lambda) \cdot v_{t+1} + \lambda \cdot R_{t+1})$$

**Critic loss.** Ek number $y$ $K$ weights ka target $h(y)$ ban jaata hai. Agar $b_k \le y < b_{k+1}$, to bin $k$ ko $(b_{k+1} - y) / (b_{k+1} - b_k)$ milta hai, bin $k + 1$ ko 1 tak ka baaki, aur sabko 0. Pehle bin se neeche saara weight pehle bin ko jaata hai; aakhri bin par ya usse upar, saara aakhri ko. Loss saare $B \cdot H$ steps $t < H$ ka mean hai:

$$C = -\frac{1}{B H} \cdot \sum \sum_k h(R_t)_k \cdot \log q_{t,k}$$

**Return scale.** Is update ke saare $B \cdot H$ returns $R_t$, $t < H$, ek saath lo. $P$ unka 95th percentile minus 5th percentile hai. $n$ sorted numbers ka percentile $p$ jagah $p / 100 \cdot (n - 1)$ par hota hai, ginti 0 se, padosiyon ke beech seedhi line. Scale updates $u = 1, 2, \dots$ par ek ghatta hua average hai, jo $S_0 = 0$ se shuru hota hai aur is shuruaat ka koi correction nahi:

$$S_u = \delta \cdot S_{u-1} + (1 - \delta) \cdot P$$

**Actor loss.** $\pi_t$ actor ke logits ka softmax hai, aur $S_u$ naya wala:

$$J = -\frac{1}{B H} \cdot \sum (\frac{R_t - v_t}{\max(1, S_u)} \cdot \log \pi_t(a_t) + \eta \cdot E_t)$$

Yahan $E_t = -\sum_a \pi_t(a) \cdot \log \pi_t(a)$ entropy hai. Chhote returns kabhi phulaye nahi jaate, kyunki divisor kam se kam 1 hai.

**Gradients.** Dono losses mein upar ke formulas ke $R_t$, $v_t$ aur $S_u$, aur isliye targets $h(R_t)$, constants maane jaate hain. $C$ ko sirf $\log q$ ke raaste differentiate karte hain, $J$ ko sirf $\log \pi$ aur $E$ ke raaste.

### What is reported

Har update ke liye: $S_u$; unhi $B \cdot H$ steps par $\text{symlog}(R_t)$ ka mean; $C$; $J$; saare critic logits ke hisaab se $C$ ke gradient ka size; saare actor logits ke hisaab se $J$ ke gradient ka size. Size matlab squares ke sum ka root. Phir pehle sapne ke returns $R_0, \dots, R_{H-1}$.

### Your task

**Paanch functions likho:**

- `symlog(x)` aur `symexp(x)`, kisi bhi shape ke arrays ke liye.
- `two_hot(y, bins)` ek naye last axis par $h(y)$ return karta hai.
- `returns(r, c, v, gamma, lam)` ko `(B, H)`, `(B, H)` aur `(B, H + 1)` ke arrays milte hain aur wo $t < H$ ke liye $R_t$ return karta hai.
- `update(S, m, e, critic, actor, action, bins, gamma, lam, decay, eta)` baaki functions laga kar chhe numbers aur saare returns return karta hai. `S` purana scale hai, `critic` ki shape `(B, H + 1, K)` hai aur `actor` ki `(B, H, A)`.

Aas paas ka program tumhare `symexp` se bins banata hai, updates ke beech `S` rakhta hai aur report print karta hai.
