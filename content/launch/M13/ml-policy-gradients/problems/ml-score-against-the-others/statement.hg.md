Slogans ke liye policy-gradient loss nikaalo, jisme baseline usi stall ke doosre slogans hain.

**`slogan_lesson(logits, tokens, mask, group, reward)` likho.** Shapes: `(N, T, V)`, `(N, T)`, `(N, T)`, `(N,)`, `(N,)`. Slogan `i` stall `group[i]` ka hai, mark `reward[i]` ($R_i$); ek stall ke slogans paas-paas hona zaroori nahi. `logits[i, t]` jagah $t$ ke `V` scores hain; chances unka softmax. `tokens[i, t]` likha gaya. Sirf `mask[i, t] = 1` wali jagahein ginti hain; baaki jagah token `-1` ho sakta hai.

$$A_i = R_i - (\text{mean mark of the other slogans of its stall})$$

Ek hi slogan wala stall **chhod diya** jaata hai; us slogan ka advantage 0.

Stall $g$ mein $n_g$ slogans, slogan $i$ ki gini jagahein $M_i$, aur $G$ na chhode gaye stalls ho to:

$$L = -\frac{1}{G} \sum_{g} \frac{1}{n_g} \sum_{i \in g} A_i \sum_{t \in M_i} \log p_{i,t}(\text{token}_{i,t})$$

Yaani har stall ka wazan barabar hai, aur slogan ke log chances jode jaate hain, average nahi. Advantages fixed hain: unse gradient nahi jaata.

**Advantages, loss, aur `logits` se loss ka gradient `(N, T, V)` return karo.** Saare stall chhoot jaayein to loss 0 aur gradient sab zeros. Inputs ko mat badalna. Scores 1000 tak ho sakte hain.
