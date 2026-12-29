Apne trees ka average lene wale forest ke liye guess ka variance, aur goal tak pahunchne ke liye kitne trees chahiye, nikaalo.

- Har tree ke guess ka variance same $v$ hai.
- Do alag trees $a$ aur $b$ ka correlation $r$ percent hai:

$$\text{Cov}(a, b) = \frac{r}{100} \cdot v$$

Jod ka variance **saare ordered pairs** ke covariances ka jod hai, tree khud ke saath bhi, aur $\text{Cov}(a, a) = v$.

**Formula kaagaz par nikaalo, phir `enough_trees(v, r, trees, goal)` likho.** Chaaron barabar lambai ke 1-D `int64` arrays hain, har forest ki ek entry. **Teen arrays return karo:**

- `now`: `trees` trees ke mean ka variance.
- `floor`: wo value jiske paas variance tab aata hai jab trees ki ginti bina rukawat badhe.
- `need`: sabse chhoti trees ginti, jo kam se kam 1, ho aur jiske liye mean ka variance **zyada se zyada** `goal` ho; koi ginti na pahunche to `-1`.

`need` exact hona chahiye aur bahut bada ho sakta hai, isliye ek-ek karke trees aazmaana nahi chalega. Inputs mat badalna.
