`write_live(x, wq, wk, wv, fade)` theek karo: live commentary jiski memory sirf aakhri `W` words ki hai. Pehle `W` outputs perfect hain; uske baad galat, bina crash ke. Idea wahi rakho: memory mein `W` se zyada words kabhi nahi. Jod aur softmax sahi hain. Do galtiyan hain, dono ek doosre ko chhupati hain.

**Ise kya karna chahiye.** `W` `fade` ki length hai. Word $t$ (0 se) `d` numbers ki row $x_t$ hai:

$$q_t = x_t W_q, \quad k_t = x_t W_k, \quad v_t = x_t W_v$$

$q_t$, $k_t$ mein $m$ numbers hain. Word $t$ khud ko aur pehle ke words ko dekhta hai, par sirf sabse naye `W`. Word $j$ ka score:

$$s_j = \frac{q_t \cdot k_j}{\sqrt{m}} + \text{fade}_{t - j}$$

`fade[0]` khud word ke liye, `fade[1]` usse theek pehle wale ke liye, aur aage. Dekhe gaye words par $E = \sum_j \exp(s_j)$ ho to:

$$o_t = \sum_j \frac{\exp(s_j)}{E} \, v_j$$

**Outputs return karo, har word ki ek row.** Inputs ko mat badalna.
