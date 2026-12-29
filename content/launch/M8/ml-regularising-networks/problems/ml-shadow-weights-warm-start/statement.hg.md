Weights ka dheema moving average (**shadow**) rakho, aur uske zero start ko correct karo.

`run` ka shape `(T, k)` hai: row 1 mein training step 1 ke baad ke `k` weights hain, row 2 mein step 2 ke baad ke, aur aage. Shadow $s_0$ saare zeros hai. Step $t$ (1 se $T$) ke baad:

$$d_t = \text{the smaller of } \text{decay} \text{ and } \frac{1 + t}{10 + t}$$

$$s_t = d_t \cdot s_{t-1} + (1 - d_t) \cdot w_t$$

$s_T$, `run` ki rows ka sum hai, har ek kisi hisse se guna. Zero start ka bhi ek hissa hai, isliye rows ke hisse 1 se thoda kam jod-te hain. **Corrected shadow**, $s_T$ divide rows ke hisson ka sum hai.

**`shadow_of_run(run, decay)` likho.** `(k,)` shape ke do arrays return karo: shadow $s_T$ aur corrected shadow. Runs mein 3 million steps tak hote hain: steps par loop ke bina poore run par ek saath kaam karo.

Program `n` rows ka chhota log padhta hai aur use `laps` baar dohra kar `run` banata hai, to `T = n · laps`.
