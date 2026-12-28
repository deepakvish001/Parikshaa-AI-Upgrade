Do judge wahi `n` song lines padhte hain aur har line ko ek mood dete hain, 0 se `k - 1` tak ka ek number. Kai lines par dono sehmat hain. Lekin agar dono lagbhag hamesha "happy" hi bolein, to bina padhe bhi aksar sehmat ho jaayenge. Hamein jaanna hai ki wo **kismat se aage** kitna sehmat hain.

Maan lo $a_c$ un lines ki ginti hai jinhe pehle judge ne mood $c$ diya, aur $b_c$ unki jinhe doosre judge ne mood $c$ diya.

- Dikhi hui sehmati $p_o$ lines ka wo hissa hai jahan dono ne ek hi mood diya.
- Kismat wali sehmati $p_e$ wo hai jo tab milti jab har judge apni aadat rakhe par lines aankh band karke chune:

$$p_e = \sum_{c=0}^{k-1} \frac{a_c}{n} \cdot \frac{b_c}{n}$$

- Kismat se aage ki sehmati hai

$$\kappa = \frac{p_o - p_e}{1 - p_e}$$

Judge hamesha sehmat hon to ye 1 hai, kismat se behtar na hon to 0, aur usse bhi kharab hon to 0 se neeche. Agar $p_e = 1$ ho (dono judges ne har line ko ek hi, wahi mood diya), to formula 0 se divide karega: tab $\kappa = 1$ return karo.

**`agreement(first, second, k)` likho.** `first` aur `second` lambai `n` ke 1-D integer arrays hain. $p_o$, $p_e$ aur $\kappa$ return karo. Ho sakta hai kuch moods kabhi use na hue hon. Inputs ko mat badalna.
