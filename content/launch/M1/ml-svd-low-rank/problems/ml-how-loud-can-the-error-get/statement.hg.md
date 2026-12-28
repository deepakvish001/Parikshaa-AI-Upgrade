Ek map office `n` readings $b$ se `n` heights $x$ nikalta hai, $A x = b$ solve karke, jahan `A` square table hai. Reading kabhi perfect nahi hoti. Jab $b$ badal kar $b + \Delta b$ ho jaaye, to solution $x + \Delta x$ ho jaata hai. $\|v\| = \sqrt{v_1^2 + \dots + v_n^2}$ ke saath do relative errors hain

$$e_{in} = \frac{\|\Delta b\|}{\|b\|}, \qquad e_{out} = \frac{\|\Delta x\|}{\|x\|}$$

**Growth** $e_{out} / e_{in}$ hai. `A` ka **worst growth** un saare $b$ aur $\Delta b$ par sabse bada growth hai jo 0 nahi hain.

Office ek log rakhta hai. Har line mein isi `A` ke ek solve ka $e_{in}$ aur $e_{out}$ hai, par $b$ aur $\Delta b$ nahi rakhe gaye. Kuch lines galat type hui hain. Line **possible** hai jab koi $b$ jo 0 na ho aur koi $\Delta b$ theek yahi do numbers dein. Dhyan do: growth bahut bada ho sakta hai, aur bahut chhota bhi.

**`check_log(A, e_in, e_out)` likho.** `A` ek `(n, n)` float array hai, baaki do `q` numbers ke 1-D float arrays hain. Worst growth return karo, aur `q` True ya False ka array: kya line possible hai?

- Maano $s_1$ aur $s_n$ `A` ke sabse bade aur sabse chhote singular value hain, yaani `A` kisi arrow ko zyada se zyada aur kam se kam kitna stretch karta hai. `A` **singular** gina jaata hai jab $s_n \le 10^{-10} \cdot s_1$. Tab worst growth `np.inf` hai aur har line possible gini jaati hai.
- Jab $e_{in} = 0$ ho aur `A` singular na ho, to sirf $e_{out} = 0$ possible hai.
- Tests mein koi growth limit ke 0.1 percent ke andar nahi hai, aur jo table singular nahi hai uska worst growth zyada se zyada $10^6$ hai.
- `np.linalg.svd` use kar sakte ho. $A^\top A$ ke eigenvalues ke roots yahan kaafi exact nahi hain: table ka square lene se bahut chhota $s_n$ kho jaata hai.
