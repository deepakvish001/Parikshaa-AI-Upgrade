Chhoti pilot study se estimate karo ki scores ka farak kahan se aata hai, phir budget mein sabse kam error wale quizzes, seeds aur questions chuno.

**Do functions likho:**

- `parts(y)`: `y` `(D, S, I)`; paanch estimates return karo.
- `best_split(y, quiz, seed, question, answer, budget)` `parts` use karta hai; sabse chhota error aur use paane wala ek split `D'`, `S'`, `I'` do (kai hon to koi bhi).

`S` seeds se `S` models, har ek wahi `D` quizzes, har quiz mein `I` questions:

$$y_{dsi} = \mu + a_d + b_s + c_{ds} + q_{di} + e_{dsi}$$

$\mu$ constant; baaki random, independent, mean 0, variances $V_1$ ($a_d$, quiz), $V_2$ ($b_s$, seed), $V_3$ ($c_{ds}$), $V_4$ ($q_{di}$, question), $V_5$ ($e_{dsi}$). Dots matlab average; har sum saare `D · S · I` scores par:

$$T_1 = \sum (\bar{y}_{d\cdot\cdot} - \bar{y})^2 \qquad T_2 = \sum (\bar{y}_{\cdot s\cdot} - \bar{y})^2 \qquad T_3 = \sum (\bar{y}_{ds\cdot} - \bar{y}_{d\cdot\cdot} - \bar{y}_{\cdot s\cdot} + \bar{y})^2$$

$$T_4 = \sum (\bar{y}_{d\cdot i} - \bar{y}_{d\cdot\cdot})^2 \qquad T_5 = \sum (y_{dsi} - \bar{y}_{ds\cdot} - \bar{y}_{d\cdot i} + \bar{y}_{d\cdot\cdot})^2$$

$V_1, \dots, V_5$ ke **estimates** wo hain jinse paanchon expected sums table ke barabar hon; negative aaye to waisa hi batao.

Asli study mein naye $D'$, $S'$, $I'$ (whole, kam se kam 1), same design, result saare scores ka mean, cost

$$D' \cdot \text{quiz} + S' \cdot \text{seed} + D' \cdot I' \cdot \text{question} + D' \cdot S' \cdot I' \cdot \text{answer}$$

`budget` se zyada nahi. **Error** $\mu$ ke aas-paas us mean ka standard deviation hai, estimates se, negative ko 0 maan kar. Inputs ko mat badalna.
