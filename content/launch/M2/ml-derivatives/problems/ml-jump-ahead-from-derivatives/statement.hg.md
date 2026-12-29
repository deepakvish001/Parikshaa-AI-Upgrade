Derivatives se `d` seconds aage ki value har order ke liye predict karo, aur pehla kaafi paas wala order dhundo.

Ek pal par train ki jagah $f_0$, speed $f_1$, aur aage ke derivatives $f_2, \dots, f_K$ pata hain. Order $k$ ka guess $d$ me degree zyada se zyada $k$ wala wahi ek polynomial hai jiski $d = 0$ par value aur pehle $k$ derivatives $f_0, \dots, f_k$ hon. $k = 2$ par:

$$f_0 + f_1 \cdot d + \frac{f_2 \cdot d^2}{2}$$

**`step_by_step_guess(derivs, d, truth, tol)` likho.** `derivs` shape `(K+1,)` ka `float64` array hai jisme $f_0$ se $f_K$. `d` negative ya 0 ho sakta hai. `truth` wo jagah hai jahan train sach me mili.

**Do cheezein return karo:**

- shape `(K+1,)` ka array jisme order 0, 1, …, K ke guesses;
- sabse chhota order jiska guess `truth` se, kisi bhi taraf, zyada se zyada `tol` door ho, ya koi na ho to `-1`.

`derivs` ko mat badalna.
