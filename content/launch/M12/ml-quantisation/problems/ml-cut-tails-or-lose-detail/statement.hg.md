Numbers ki list `x` ko `b` bits mein aise marks se store karte hain jo 0 ke dono taraf barabar doori par hain. Hum ek **cut line** `c` chun sakte hain. Tab marks `-c` se `c` tak chalte hain, aur bahar wala number apni taraf ke aakhri mark par store hota hai. $\mathrm{top} = 2^{b-1} - 1$ ke saath:

$$\mathrm{scale} = \frac{c}{\mathrm{top}}$$

$$\mathrm{code} = \text{round}(x / \mathrm{scale})$$

`-top` se neeche ka code `-top` ban jaata hai, `top` se upar ka code `top`, aur wapas padha gaya number $\mathrm{back} = \mathrm{scale} \cdot \mathrm{code}$ hai.

Bahut door ki line kuch nahi kaatti, par uske marks door door hote hain, isliye har number mota mota round hota hai. 0 ke paas ki line baareeki se round karti hai par bade numbers ko kaat deti hai. Line ka error saare `n` numbers par $(x - \mathrm{back})^2$ ka mean hai. Uske do hisse hain, aur dono ko usi `n` se divide karte hain:

- **cut part**: sirf $|x| > c$ wale numbers;
- **rounding part**: baaki saare numbers.

`peak` sabse bada $|x|$ hai. Try karne ke liye `K` lines hain: $c_j = \mathrm{peak} \cdot j / K$, jahan $j = 1, 2, \dots, K$.

**`best_line(x, b, K)` likho.** Ye sabse kam error wali line ke liye `j`, $c_j$ ka error, uska cut part aur uska rounding part return karta hai. Jin lines ka error sabse kam error se `0.000000001` se kam upar ho, wo barabar achhi maani jaati hain; unmein se **sabse chhota** `j` lo. Agar har number 0 ho, to `1, 0, 0, 0` return karo. `x` ko mat badalna.
