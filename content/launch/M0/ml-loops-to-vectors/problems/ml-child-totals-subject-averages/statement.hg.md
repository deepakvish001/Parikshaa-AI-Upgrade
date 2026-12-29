Marks table se har bachche ka total aur har subject ka average lautao.

**`totals_and_averages(marks)` likho.** `marks` ki shape `(n, d)` hai: `n` bachche (rows) aur `d` subjects (columns).

**Do arrays return karo:** pehle `n` totals, phir `d` averages.

- Bachche ka total: uski row ke marks jodo.
- Subject ka average: column ke marks jodo aur bachchon ki ginti se divide karo.

$$total_i = \sum_{j} x_{ij} \qquad average_j = \frac{1}{n}\sum_{i} x_{ij}$$

Yahan $x_{ij}$ bachche $i$ ke subject $j$ ke marks hain.

**Naya word: axis**, yaani table me ek disha. Axis 0 rows ke **neeche** ki taraf jaata hai aur uski lambai `n` hai; axis 1 columns ke **aar paar** jaata hai aur lambai `d` hai. Jis axis par jodte ho wo hat jaata hai: axis 0 par jodo to `d` numbers bachte hain, axis 1 par `n`.

Aas paas ka program cases padhta hai aur results print karta hai.
