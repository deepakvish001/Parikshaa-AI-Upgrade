Do judges `n` song lines ke moods par **kismat se aage** kitne sehmat hain, nikaalo (Cohen's kappa). Har judge har line ko ek mood deta hai, 0 se `k - 1` tak ka number.

$a_c$ un lines ki ginti hai jinhe pehle judge ne mood $c$ diya, aur $b_c$ doosre judge ne.

- Dikhi sehmati $p_o$ un lines ka hissa hai jahan dono ne same mood diya.
- Kismat se sehmati $p_e$ wo hai jiski ummeed hai agar har judge apni aadat rakhe par lines aankh band karke chune:

$$p_e = \sum_{c=0}^{k-1} \frac{a_c}{n} \cdot \frac{b_c}{n}$$

- Kismat se aage wali sehmati hai

$$\kappa = \frac{p_o - p_e}{1 - p_e}$$

Judges hamesha sehmat hon to ye 1 hai, kismat se behtar na hon to 0, aur usse bure hon to 0 se neeche. Agar $p_e = 1$ ho (dono ne har line ko ek hi mood diya), to formula 0 se bhaag dega: tab $\kappa = 1$ return karo.

**`agreement(first, second, k)` likho.** `first` aur `second` `n` length ke 1-D integer arrays hain. $p_o$, $p_e$ aur $\kappa$ return karo. Kuch moods kabhi use na hon, ye ho sakta hai. Inputs ko mat badalna.
