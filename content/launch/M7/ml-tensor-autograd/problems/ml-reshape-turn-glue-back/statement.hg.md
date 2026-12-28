Hamare engine ke teen operations koi number nahi badalte, wo sirf cells ko hilate hain:

- `reshape(x, shape)`: wahi cells, row by row padhe hue, nayi shape mein.
- `turn(x, axes)`: axes naye kram mein. Result ka axis number `q`, `x` ka axis `axes[q]` hai. Negative axis ant se gina jaata hai, yaani `-1` aakhri axis hai.
- `glue(sheets, axis)`: do ya zyada sheets ek axis par jodi hui (ye bhi negative ho sakta hai). Us axis par unke size alag ho sakte hain. Ek hi sheet ek se zyada baar aa sakti hai.

Har ek nayi `Sheet` banata hai jisme `value`, usi shape ka `slope`, uske `parents` aur ek `push` hai. `push` ko result ke har cell ka slope us cell mein **jodna** hai jahan se wo aaya tha: cell $c$ ka ghar $h(c)$ ho to

$$\text{slope}_{p} = \sum_{c:\ h(c) = p} \text{slope}_c$$

Starter ka program yahi sab karta hai, aur wo **toota hua** hai. Logon ne ye dekha: har result ki values sahi hain. Purane tests, do axes wale pages aur ek size ki sheets ke saath, sab sahi slopes dete the. Jab se teen axes wale pages aur alag size ki sheets aayi hain, kuch slopes galat cells mein baithte hain, aur kuch runs shapes ke error par ruk jaate hain.

**Galti dhoondho aur program theek karo**, taaki har leaf ko sahi slope mile. Functions ke naam aur arguments wahi rakho. Aas paas ka program ek **tape** (har line mein ek sheet) chalata hai aur aakhri sheet se settle karta hai.
