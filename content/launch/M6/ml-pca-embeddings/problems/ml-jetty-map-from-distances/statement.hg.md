Kerala backwaters ke ek naav wale ke paas naksha nahi hai, sirf ek table hai: har do jetties ke beech naav chalane mein kitne minute lagte hain, dono taraf barabar. Hum $n$ jetties ko kagaz par points ki tarah banana chahte hain taaki kagaz ki dooriyan table se milein.

Maano $D_{ij}$ jetty $i$ aur $j$ ke beech ka samay hai. Ye steps karo.

**1. Square karo aur centre karo.** Maano $A_{ij} = D_{ij}^2$, $r_i$ table $A$ ki row $i$ ka average hai, aur $g$ poore $A$ ka average. Tab

$$B_{ij} = -\frac{1}{2} \left( A_{ij} - r_i - r_j + g \right)$$

**2. $B$ ke do sabse bade eigenvalues lo**, $\lambda_1 \ge \lambda_2$, aur unke length 1 wale eigenvectors $v_1$ aur $v_2$. Jetty $i$ ka point ye hai:

$$\left( \sqrt{\lambda_1} \, v_{1i}, \ \sqrt{\lambda_2} \, v_{2i} \right)$$

Jo eigenvalue `1e-6` ya usse kam ho, wo 0 maana jaata hai, negative ho tab bhi: uska poora column 0 hai. Agar ek hi jetty ho, to dono numbers 0 hain.

**Sign rule:** dono eigenvectors mein sabse badi absolute value wali entry positive honi chahiye. Jin absolute values ka farq `1e-9` se kam ho, wo barabar maani jaati hain, aur barabar walon mein **pehli** jetty faisla karti hai.

**3. Naksha jaancho.** Worst error saare pairs mein sabse bada $|D_{ij} - \text{distance on the map}|$ hai, yaani table aur nakshe ki doori ka sabse bada farq.

**`draw_map(D)` likho.** `D` shape $(n, n)$ ka 2-D float array hai, symmetric, diagonal par zeros. Naksha, shape $(n, 2)$, aur worst error return karo. `D` ko mat badalna. Har test mein jo eigenvalue kaam aata hai wo baakiyon se saaf alag hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
