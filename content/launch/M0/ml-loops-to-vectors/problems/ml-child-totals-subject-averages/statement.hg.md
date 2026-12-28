Teacher ke paas marks ki ek table hai. Har **row** ek bachcha hai aur har **column** ek subject. Do log iske baare mein poochhte hain:

- Parents ko har bachche ka **total** chahiye: bachche ki row ke marks jodo.
- Principal ko har subject ka **average** chahiye: subject ke column ke marks jodo aur bachchon ki ginti se divide karo.

**Naya shabd: axis.** Axis matlab table mein ek disha. `n` rows aur `d` columns wali table mein axis 0 rows ke saath **neeche** jaata hai aur uski lambai `n` hai. Axis 1 columns ke saath **aage** jaata hai aur uski lambai `d` hai. Jis axis par jodte ho, wo axis gayab ho jaata hai: axis 0 par jodo to `d` numbers bachte hain, aur axis 1 par jodo to `n` numbers.

$$total_i = \sum_{j} x_{ij} \qquad average_j = \frac{1}{n}\sum_{i} x_{ij}$$

Yahan $x_{ij}$ subject $j$ mein bachche $i$ ke marks hain, aur $\sum$ ka matlab hai "sabko jodo".

**`totals_and_averages(marks)` likho.** `marks` ek array hai jiska shape `(n, d)` hai: `n` bachche aur `d` subjects. Do arrays return karo: pehle `n` totals, phir `d` averages.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
