**Interviewer:** "Ye program din bhar live cricket commentary likhta hai. Iski memory chhoti hai, isliye ye sirf aakhri `W` words rakhta hai. Pehle `W` outputs bilkul sahi hain. Uske baad galat hain, jabki kuch crash nahi hota. Ise theek karo."

Word number $t$ (0 se) `d` numbers ki row $x_t$ hai. Isse hum ek question, ek key aur ek value banate hain:

$$q_t = x_t W_q, \quad k_t = x_t W_k, \quad v_t = x_t W_v$$

$q_t$ aur $k_t$ mein $m$ numbers hain. Word $t$ khud ko aur apne se pehle ke words ko dekhta hai, par sirf sabse naye `W` words ko. Word $j$ ka score hai

$$s_j = \frac{q_t \cdot k_j}{\sqrt{m}} + \text{fade}_{t - j}$$

jahan $\text{fade}$ `W` numbers ki di hui list hai: `fade[0]` khud word ke liye, `fade[1]` theek pehle wale word ke liye, aur aise hi aage. Word $t$ jin words ko dekhta hai un sab par $E = \sum_j \exp(s_j)$ lo, to output hai

$$o_t = \sum_j \frac{\exp(s_j)}{E} \, v_j$$

**`write_live(x, wq, wk, wv, fade)` ko theek karo.** `W` matlab `fade` ki lambai. Outputs return karo, har word ke liye ek row. Inputs ko mat badalna.

Starter mein poora toota hua program hai. "Iska idea rehne do: memory mein kabhi `W` se zyada words na hon. Sums aur softmax sahi hain. Do galtiyan hain, aur dono ek doosre ko chhupati hain."
