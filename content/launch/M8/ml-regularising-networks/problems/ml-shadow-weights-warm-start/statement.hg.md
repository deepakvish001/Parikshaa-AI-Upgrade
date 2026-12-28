Ek model agle din ka pyaaz ka daam batata hai. Wo chhote batches se train hota hai, isliye uske weights uchhalte rehte hain. Lab ek doosri copy rakhti hai, **shadow**, jo weights ke peeche dheere dheere chalti hai. Use wahi shadow hoga.

`run` `(T, k)` shape ka float array hai. Row 1 mein training step 1 ke baad ke `k` weights hain, row 2 mein step 2 ke baad ke, aur aise hi step `T` tak. Shadow $s_0$ saare zeros se shuru hota hai. Step $t$ ke baad (1 se $T$ tak), us step ke weights $w_t$ ke saath:

$$d_t = \text{the smaller of } \text{decay} \text{ and } \frac{1 + t}{10 + t}$$

$$s_t = d_t \cdot s_{t-1} + (1 - d_t) \cdot w_t$$

Yaani $d_t$ dono mein se chhota number hai. Shadow apna $d_t$ hissa rakhta hai, aur shuru ke steps mein kam rakhta hai.

Ant mein $s_T$ `run` ki rows ka sum hai, har row kisi hisse se guna hokar. Shuru ke zeros ka bhi ek hissa hota hai, isliye rows ke hisson ka jod 1 se thoda kam hota hai. **Corrected shadow** yaani $s_T$ ko rows ke hisson ke jod se divide karna.

**`shadow_of_run(run, decay)` likho.** `(k,)` shape ke do arrays return karo: shadow $s_T$ aur corrected shadow. Run mein 3 million tak steps hote hain: steps par loop chalaye bina, poore run par ek saath kaam karne ki koshish karo.

Function ke aas paas ka program `n` rows ka chhota log padhta hai aur use `laps` baar ek ke baad ek rakh kar `run` banata hai, isliye `T = n · laps`.
