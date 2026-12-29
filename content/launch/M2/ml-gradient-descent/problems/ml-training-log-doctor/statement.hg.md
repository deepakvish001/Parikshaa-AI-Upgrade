Loss curve $L_0, L_1, \dots, L_{m-1}$ me kya gadbad hai naam do, aur uske baare me ek number.

Isi order me poochho; **pehla** haan naam deta hai:

1. `broken`: koi loss finite nahi (`nan` ya `inf`)?
2. `runaway`: aakhri loss pehle se bada?
3. `bouncing`: step $i$, $1 \le i \le m-2$, **turn** hai jab loss ek taraf strictly upar aur doosri taraf strictly neeche jaaye (neeche aakar phir upar, ya ulta). Bouncing matlab in $m-2$ andar ke steps me se **aadhe se zyada** turns.
4. `stuck`: aakhri loss pehle ke aadhe se upar, aur aakhri `window` losses me sabse bada minus sabse chhota pehle loss ke sauve hisse se kam?

Sab na ho to `healthy`. Number:

- `broken`: pehla non-finite loss wala step.
- `runaway`, `healthy`: sabse chhote loss wala step, kai hon to sabse pehla.
- `bouncing`: turns ki ginti.
- `stuck`: sabse pehla step $s$ jahan se end tak max minus min loss pehle loss ke sauve hisse se kam hai.

**`diagnose(loss, window)` likho.** `loss` 1-D float array hai.

**Naam aur number return karo.** Aas paas ka program cases padhta hai aur results print karta hai.
