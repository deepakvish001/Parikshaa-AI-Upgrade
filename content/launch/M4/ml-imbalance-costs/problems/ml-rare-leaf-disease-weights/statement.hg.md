Har patti-bimari ki kind ko ek **weight** do taaki rare kinds bhi aam kinds jitni gini jaayein, phir galtiyon ka weighted share nikaalo. Kinds `0` se `k - 1` tak numbered hain.

$n$ photos ki ginti hai, $n_c$ un photos ki jinki asli kind $c$ hai, aur $P$ un kinds ki jo truth mein **kam se kam ek baar** aati hain. Phir

$$w_c = \frac{n}{P \cdot n_c}$$

Jo kind truth mein kabhi nahi aati uska weight `0` hai.

Har photo apni **asli** kind ka weight rakhti hai. **Galtiyon ka weighted share** galat chhaanti photos ka total weight bhaag saari photos ka total weight hai.

**`fair_mistakes(truth, guess, k)` likho.** `truth` aur `guess` barabar lambai ke 1-D whole-number arrays hain. **Do cheezein return karo:** `k` weights ka array, aur galtiyon ka weighted share. Guess aisi kind bhi ho sakti hai jo truth mein kabhi nahi. Inputs mat badalna.
