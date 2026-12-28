Ek chhota language model school fair ke stalls ke liye slogans likhta hai. Ek stall ke liye wo kai slogans likhta hai, aur bachche har slogan ko marks dete hain. 7 marks ek boring stall ke liye bahut achhe ho sakte hain aur mashhoor stall ke liye kam. Isliye slogan ko **usi** stall ke **baaki** slogans se milaya jaata hai.

Slogan `i` stall `group[i]` ke liye likha gaya aur use `reward[i]` marks mile, inhe $R_i$ kaho. Ek stall ke slogans paas paas hona zaroori nahi. $n_g$ stall $g$ ke slogans ki ginti hai. Slogan ka advantage hai

$$A_i = R_i - (\text{mean mark of the other slogans of its stall})$$

yaani apne marks minus usi stall ke baaki slogans ke marks ka mean. Jis stall ka ek hi slogan hai uske paas baaki koi nahi: wo **chhod diya jaata hai**, aur uske slogan ka advantage 0 hai.

Slogan `T` tokens ki ek row hai. Jagah $t$ ke liye model ne `V` scores `logits[i, t]` diye; chances unka softmax hain. Jo token likha gaya wo `tokens[i, t]` hai. Sirf `mask[i, t] = 1` wali jagah gini jaati hain. Baaki jagah token `-1` ho sakta hai aur uska koi matlab nahi. $M_i$ slogan $i$ ki wo jagah hain jo gini jaati hain. $G$ un stalls ki ginti hai jo chhode nahi gaye, aur loss hai

$$L = -\frac{1}{G} \sum_{g} \frac{1}{n_g} \sum_{i \in g} A_i \sum_{t \in M_i} \log p_{i,t}(\text{token}_{i,t})$$

Yaani har stall ka wazan barabar hai, aur ek slogan ke log chances jode jaate hain, unka average nahi. Advantages tay numbers hain: unme se koi slope nahi jaata.

**`slogan_lesson(logits, tokens, mask, group, reward)` likho.** Shapes `(N, T, V)`, `(N, T)`, `(N, T)`, `(N,)` aur `(N,)` hain. Teen cheezein return karo: advantages, loss, aur `logits` ke hisaab se loss ka gradient, jiska shape `(N, T, V)` ho. Agar har stall chhoot jaaye to loss 0 hai aur gradient poora zero. Inputs ko mat badalna. Scores 1000 tak bade ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
