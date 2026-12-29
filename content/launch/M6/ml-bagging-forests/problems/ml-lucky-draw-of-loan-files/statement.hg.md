Random forest ke bootstrap samples ka hisaab do. 0 se numbered `n` files aur `T` trees hain; har tree **replacement ke saath** `m` baar file nikalta hai.

**`draw_report(draws, n)` likho**, jahan `draws` `(T, m)` shape ka integer array hai. **Chaar cheezein return karo:**

- `counts`, `(T, n)` shape ka integer array: har tree ne har file kitni baar nikali.
- `share`, har tree ki ek value: uske dher mein **alag** files ki ginti bhaag `n`.
- `missed`, har file ka ek integer: kitne trees ne use kabhi nahi nikala.
- `chance`, ek number: `m` fair draws wale dher mein ek di hui file hone ka chance.

$$\text{chance} = 1 - \left(1 - \frac{1}{n}\right)^{m}$$

$n$ files ki ginti hai aur $m$ ek tree ke draws; dono alag ho sakte hain. `draws` mat badalna, aur draws par Python loop ke bina karne ki koshish karo.
