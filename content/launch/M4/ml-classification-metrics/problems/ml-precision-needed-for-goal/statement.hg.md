Fixed recall ke liye wo precision nikaalo jisse F-beta target ke barabar ho.

Precision $P$ aur recall $R$ 0 se 1 tak. $\beta$ ke saath (1 se upar recall ko, 1 se neeche precision ko wazan):

$$F_\beta = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

Target $T$ diya ho to $P$ pehle kaagaz par nikaalo.

**`precision_needed(recall, beta, target)` likho.** Teeno same lambai ke 1-D float arrays; har jagah ek sawaal.

**Har sawaal ke zaroori $P$ ka float array return karo.** 0 se upar aur 1 tak koi $P$ $T$ na pahunche to `-1`. $P = 1$ allowed; `1 + 1e-9` tak ka result pahunchne layak maano aur 1 do. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
