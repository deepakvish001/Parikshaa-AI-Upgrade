Jab numbers `x` `b` bits me rakhe jaate hain, to sabse kam error wali clipping line `c` dhoondo.

Nishaan 0 ke dono taraf barabar, `-c` se `c` tak hain, aur bahar ka number apni taraf ke aakhri nishaan par rakha jaata hai. $\mathrm{top} = 2^{b-1} - 1$ ke saath:

$$\mathrm{scale} = \frac{c}{\mathrm{top}}$$

$$\mathrm{code} = \text{round}(x / \mathrm{scale})$$

`-top` se neeche ka code `-top` banta hai, `top` se upar ka `top`, aur $\mathrm{back} = \mathrm{scale} \cdot \mathrm{code}$.

Door wali line kuch nahi kaat ti par mota round karti hai; 0 ke paas wali line baareek round karti hai par bade numbers kaat ti hai. Line ka error saare `n` numbers par $(x - \mathrm{back})^2$ ka mean hai. Iske do hisse hain, dono usi `n` se bhaag:

- **cut part**: sirf $|x| > c$ wale numbers;
- **rounding part**: baaki saare numbers.

`peak` sabse bada $|x|$ ho. Try karne ko `K` lines hain: $c_j = \mathrm{peak} \cdot j / K$, $j = 1, 2, \dots, K$.

**`best_line(x, b, K)` likho.** Sabse kam error wali line ke liye `j`, $c_j$ ka error, uska cut part aur rounding part return karo. Sabse chhote error se `0.000000001` se kam upar wali lines barabar achhi hain; unme **sabse chhota** `j` lo. Saare numbers 0 hon to `1, 0, 0, 0` return karo. `x` ko mat badalna.
