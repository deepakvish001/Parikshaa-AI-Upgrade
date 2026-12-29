$A x = b$ ki worst error growth nikaalo, aur check karo ki log ke kaunse error pairs possible hain.

`A` square hai. $b$ jab $b + \Delta b$ banta hai to solution $x + \Delta x$ ban jaata hai. $\|v\| = \sqrt{v_1^2 + \dots + v_n^2}$ lekar relative errors hain

$$e_{in} = \frac{\|\Delta b\|}{\|b\|}, \qquad e_{out} = \frac{\|\Delta x\|}{\|x\|}$$

**Growth** $e_{out} / e_{in}$ hai. `A` ki **worst growth** saare $b$, $\Delta b$ par, jo 0 nahi hain, sabse badi growth hai.

Log ki ek line me ek solve ka $e_{in}$ aur $e_{out}$ hai; $b$ aur $\Delta b$ nahi rakhe gaye. Line **possible** hai jab koi $b$, jo 0 nahi hai, aur koi $\Delta b$ theek yahi do numbers dein. Growth bahut badi ho sakti hai, aur bahut chhoti bhi.

**`check_log(A, e_in, e_out)` likho.** `A` `(n, n)` float array hai, baaki do `q` numbers ke 1-D float arrays.

**Worst growth, aur `q` True/False ka array return karo: har line possible hai?**

- $s_1$, $s_n$ `A` ki sabse badi aur sabse chhoti singular value hain. $s_n \le 10^{-10} \cdot s_1$ ho to `A` **singular** hai. Tab worst growth `np.inf` aur har line possible.
- $e_{in} = 0$ aur `A` singular na ho to sirf $e_{out} = 0$ possible.
- Tests me koi growth limit ke 0.1 percent andar nahi, aur non-singular table ki worst growth zyada se zyada $10^6$.
- `np.linalg.svd` use kar sakte ho. $A^\top A$ ke eigenvalues ke roots kaafi exact nahi: square karne se bahut chhota $s_n$ kho jaata hai.
