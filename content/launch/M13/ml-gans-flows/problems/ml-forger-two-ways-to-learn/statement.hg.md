Ek nakalchi purane block prints ki copy banata hai aur ek inspector har print ko score deta hai. Score $s$ koi bhi real number ho sakta hai, aur inspector ka bharosa ki print asli hai, ye hai:

$$\sigma(s) = \frac{1}{1 + e^{-s}}$$

Ek batch mein $n$ asli prints hain jinke scores $r_1, \dots, r_n$ hain, aur $m$ nakli prints jinke scores $f_1, \dots, f_m$ hain. Inspector is loss ko chhota karna chahta hai:

$$L_D = -\frac{1}{n}\sum_{i=1}^{n} \log \sigma(r_i) - \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

Nakalchi in do losses mein se kisi ek ko chhota kar sakta hai:

$$L_A = \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

$$L_B = -\frac{1}{m}\sum_{j=1}^{m} \log \sigma(f_j)$$

**`forger_losses(real, fake)` likho.** `real` ka shape `(n,)` hai aur `fake` ka shape `(m,)`, dono scores ke float arrays hain. Paanch cheezein isi kram mein return karo: $L_D$, $L_A$, $L_B$, slopes $\partial L_A / \partial f_j$ ka array aur slopes $\partial L_B / \partial f_j$ ka array, dono ka shape `(m,)`.

`log` natural logarithm hai. Scores `1000` aur `-1000` tak jaate hain, aur tab bhi har jawab sahi aur finite number hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
