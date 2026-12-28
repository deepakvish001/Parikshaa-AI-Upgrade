Ek team naapti hai ki ek training recipe quiz ke questions ka jawab dene wale models kitne achhe banati hai. Ek chhoti pehli study dikhati hai ki scores kitna badalte hain, aur kis wajah se. Phir asli study ke liye ek fixed budget hai. Usme kitne quiz, seeds aur questions hone chahiye?

### Pehli study

Recipe `S` seeds ke saath chalayi jaati hai, jisse `S` trained models bante hain. Har model wahi `D` quiz karta hai, aur har quiz ke apne `I` questions hain. Quiz $d$ ke question $i$ par seed $s$ wale model ka score hai

$$y_{dsi} = \mu + a_d + b_s + c_{ds} + q_{di} + e_{dsi}$$

Yahan $\mu$ wo number hai jo team jaanna chahti hai, ek constant. Baaki saare terms random hain, independent, mean 0 ke saath. Unke variances paanch **parts** hain:

- $V_1$, $a_d$ ka: kuch quiz zyada mushkil hain.
- $V_2$, $b_s$ ka: kuch seeds ki kismat achhi hai.
- $V_3$, $c_{ds}$ ka: koi seed kisi ek quiz ko suit kar sakta hai.
- $V_4$, $q_{di}$ ka: kuch questions har seed ke liye mushkil hain.
- $V_5$, $e_{dsi}$ ka: baaki sab.

Upar ki line aur dots mean dikhate hain: $\bar{y}_{d\cdot\cdot}$ quiz $d$ ka mean hai, saare seeds aur questions par, aur $\bar{y}$ poori table ka mean. In paanchon mein se har sum **saare** `D · S · I` scores par chalta hai:

$$T_1 = \sum (\bar{y}_{d\cdot\cdot} - \bar{y})^2 \qquad T_2 = \sum (\bar{y}_{\cdot s\cdot} - \bar{y})^2 \qquad T_3 = \sum (\bar{y}_{ds\cdot} - \bar{y}_{d\cdot\cdot} - \bar{y}_{\cdot s\cdot} + \bar{y})^2$$

$$T_4 = \sum (\bar{y}_{d\cdot i} - \bar{y}_{d\cdot\cdot})^2 \qquad T_5 = \sum (y_{dsi} - \bar{y}_{ds\cdot} - \bar{y}_{d\cdot i} + \bar{y}_{d\cdot\cdot})^2$$

Model ke hisaab se har sum ki expected value paanch variances aur `D`, `S`, `I` par tiki hai. $V_1, \dots, V_5$ ke **estimates** wo paanch numbers hain jinse paanchon expected values table ke sums ke barabar ho jaayein. Estimate negative bhi aa sakta hai. Use waisa hi report karo.

### Asli study

Usme $D'$ naye quiz, $S'$ naye seeds aur har quiz mein $I'$ naye questions honge, kam se kam 1 ke whole numbers, usi design mein. Uska result uske saare scores ka mean hai. Uska kharch hai

$$D' \cdot \text{quiz} + S' \cdot \text{seed} + D' \cdot I' \cdot \text{question} + D' \cdot S' \cdot I' \cdot \text{answer}$$

rupaye, jo `budget` se upar nahi ja sakta. **Error** $\mu$ ke aas paas is mean ka standard deviation hai, estimates se gina hua; negative estimate yahan 0 maana jaata hai.

**Do functions likho:**

- `parts(y)` `(D, S, I)` shape ka array leta hai aur paanch estimates return karta hai.
- `best_split(y, quiz, seed, question, answer, budget)` `parts` ko kaam mein leta hai aur budget mein mumkin sabse chhota error return karta hai, saath mein ek split `D'`, `S'`, `I'` jo wahan pahunchta hai. Agar kai hain to koi bhi chalega.

Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur results print karta hai.
