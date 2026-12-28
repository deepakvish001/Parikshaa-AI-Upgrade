Ek bus depot tyre ka ghisna (mm mein) uski chali hui doori se guess karta hai. Model hai $\hat{y} = s \cdot x + c$, jisme slope $s$ aur bias $c$ hai. Wo ek epoch train hota hai, ek baar mein ek row: har row theek ek baar aati hai. Do logon ne wahi rows aur wahi shuruaat lekar train kiya aur alag model paaye, kyunki rows doosre order mein aayi thi. Depot jaanna chahta hai ki sirf order se kitna farq pad sakta hai.

Row $(x, y)$ par ek step abhi ke weights se miss $e = s \cdot x + c - y$ nikaalta hai, aur phir dono ko badalta hai:

$$s \leftarrow s - 2 \cdot \text{lr} \cdot e \cdot x, \qquad c \leftarrow c - 2 \cdot \text{lr} \cdot e$$

$n$ rows ke saare $n!$ orders barabar sambhav hain; ek jaise numbers wali do rows bhi do alag rows hain. Maan lo $s$ aur $c$ **aakhri row ke baad** ke weights hain.

**`order_stats(X, Y, s0, c0, lr, q)` ko** teen numbers return **karne chahiye**, sab saare $n!$ orders par exact, kuch orders se lagaya andaaza nahi:

- final $s$ ka mean;
- final $c$ ka mean;
- doori `q` par final guess $\hat{y} = s \cdot q + c$ ka **variance**: apne hi mean se uski squared doori ka mean ($n!$ se bhaag do, $n! - 1$ se nahi).

`X` aur `Y` length $n$ ke 1-D arrays hain; har order weights `s0`, `c0` se shuru hota hai. `step_maps` sahi hai aur waisa hi rahega: ek teesre number ke saath jo hamesha 1 hai, wo row $i$ ke step ko $3 \times 3$ matrix $M_i$ ki tarah likhta hai, jahan $(s, c, 1)^\top \leftarrow M_i \, (s, c, 1)^\top$. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Dono means hamesha sahi hain: kisi ne 7 rows ke saare orders chala kar dekhe aur wahi mila. Variance ek row aur do rows ke liye sahi hai. Teen rows se wo chhota aane lagta hai, aur bahut rows hon to aksar uska aadhe se zyada hissa gayab hota hai.

Program chalta hai. **Galti dhoondo aur `order_stats` ko theek karo.**
