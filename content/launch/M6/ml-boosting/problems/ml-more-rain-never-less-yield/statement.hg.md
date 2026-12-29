Aisa tree ugao jisme chune features ke liye feature badhane par (baaki fixed) jawab **kabhi neeche na jaaye**, kisi bhi input par.

Tumhe `(n, d)` shape ka `x` aur har row ka slope `g` aur bend `h` milta hai (poore numbers, `h` kam se kam 1). `up[j]` 1 hai jab feature `j` badhne par jawab kabhi gir nahi sakta. $G$, $H$ jod wala group jo $w$ jawab deta hai uska loss hai, $\lambda$ = `lam`:

$$L(w) = G \cdot w + \frac{1}{2} (H + \lambda) \cdot w^2$$

Har node ka ek **allowed range** $[\text{lo}, \text{hi}]$ hai; root ka $-\infty$ se $\infty$. Group allowed values mein sabse chhote loss wali leta hai. Root se ugao:

- Feature $j$ ka $c$ par cut row ko left bhejta hai jab $x_j \le c$. Aazmaaye cuts node mein feature ki padosi alag values ke beech ke midpoints hain.
- Gain node ka loss minus uske do sides ke losses, har ek apni best value ke saath, **node ke range ke andar**.
- `up[j]` 1 ho to jis cut ki left value right se badi ho wo mana hai.
- Sabse bada gain lo. `1e-9` se kam farak wale gains barabar: sabse chhota feature, phir sabse chhota $c$. Wo `gamma` se (`1e-9` se zyada) upar na ho, ya node depth `depth` par ho (root 0), to node leaf hai apni best allowed value ke saath.
- `up[j] = 1` wale cut ke baad $m$ left aur right values ka beech ho: left child ko $[\text{lo}, m]$ aur right ko $[m, \text{hi}]$. Doosre cuts ke baad dono $[\text{lo}, \text{hi}]$ rakhte hain.

**`rising_tree(x, g, h, up, lam, gamma, depth, new_x)` likho.** **Leaves ki ginti aur `new_x` ki har row ke jawab wala 1-D array return karo**. Inputs mat badalna.
