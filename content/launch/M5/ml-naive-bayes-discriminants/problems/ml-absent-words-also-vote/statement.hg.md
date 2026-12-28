Ek phone SMS ko folders mein baantta hai. Har SMS ke liye wo sirf ye likhta hai ki ek tay list ke kaunse words maujood hain: `1` matlab maujood, `0` matlab gair-maujood. Jo word **nahi hai**, wo bhi kuch batata hai: jis SMS mein "win" nahi hai, uske offer hone ka chance thoda kam hai.

Maan lo $n_c$ folder $c$ ke training SMS ki ginti hai, $n$ saare training SMS ki ginti, aur $m_{c,w}$ folder $c$ ke un SMS ki ginti jinmein word $w$ hai. Pehle ye chance nikalo ki folder $c$ ke SMS mein word $w$ hoga. Yahan $\alpha$ ek chhota number hai jo har chance ko 0 aur 1 se door rakhta hai:

$$p_{c,w} = \frac{m_{c,w} + \alpha}{n_c + 2\alpha}$$

Naye SMS ke liye folder $c$ ka score list ke har word $w$ ke liye ek term jodta hai:

$$s_c = \log \frac{n_c}{n} + \sum_{w} \text{term}_{c,w}$$

Word maujood ho to term $\log p_{c,w}$ hai, aur na ho to $\log(1 - p_{c,w})$. Saare log natural hain.

**`score_messages(X, y, K, alpha, Q)` likho.** `X` training table hai, shape `(n, V)`. `y` mein `n` folder numbers hain, `0` se `K - 1` tak. `Q` mein naye SMS hain, shape `(m, V)`. Scores, shape `(m, K)`, aur `m` chune hue folders return karo. Sabse bade score wala folder chuna jaata hai; jo scores sabse bade se `0.000000001` ke andar hain wo barabar maane jaate hain, aur tab **sabse chhota** folder number jeetta hai. Har folder mein kam se kam ek training SMS hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
