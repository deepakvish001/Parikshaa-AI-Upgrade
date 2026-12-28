Ek rain office ke paas `m` possible daily readings ki poori list hai; list ki har jagah barabar chance rakhti hai, aur alag jagahon par barabar values alag gini jaati hain. **Asli variance** $\sigma^2$ is list ke apne mean se squared gap ka mean hai (divisor `m`).

Naya gauge sirf `n` din dekhega. Har din wo list se ek reading nikalta hai, baaki dinon se alag, repeat allowed: $X_1, \dots, X_n$. Wo in `n` readings ke mean se squared gaps jodta hai aur kisi positive number $c$ se divide karta hai:

$$S = \sum_{i=1}^{n} (X_i - \bar{X})^2, \qquad V_c = \frac{S}{c}$$

Log behas karte hain ki $c$ `n` ho ya `n - 1`. Office ko wo $c$ chahiye jiska mean squared error sabse kam ho, jahan $c$ koi bhi positive real number ho sakta hai:

$$\text{error}(c) = \mathbb{E}\left[(V_c - \sigma^2)^2\right]$$

**`best_divisor(values, n)` likho.** `values` length `m` ka 1-D float array hai. Sabse achhe $c$ ke liye chaar numbers return karo: khud $c$; bias $\mathbb{E}[V_c] - \sigma^2$; $V_c$ ka variance; aur error. Expected values saare possible draws par hain aur exact honi chahiye, simulation se nahi. List ki saari values barabar hon to har $c$ perfect hai: `n - 1`, 0, 0, 0 return karo. Inputs ko mat badalna.
