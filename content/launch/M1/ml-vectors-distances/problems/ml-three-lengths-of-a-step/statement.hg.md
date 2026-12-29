`start` se `end` tak ke step ke teen norms lautao.

Blade ki jagah millimetres me `d` numbers hai, har motor ka ek. **Step** $v = end - start$ hai, har motor $i$ ka ek number $v_i$. **Norm** uska size naapta hai:

- **L1 norm**: motors ek ke baad ek chalein to doori.
- **L2 norm**: seedhi doori.
- **Max norm**: kisi ek motor ka sabse lamba slide.

$$\|v\|_1 = \sum_{i=1}^{d} |v_i| \qquad \|v\|_2 = \sqrt{\sum_{i=1}^{d} v_i^2} \qquad \|v\|_{\text{max}} = \max_i |v_i|$$

Yahan $|v_i|$ bina sign ka $v_i$ hai.

**`three_lengths(start, end)` likho.** Dono lambai `d` ke 1-D float arrays hain.

**Step ka L1 norm, L2 norm aur max norm, isi order me return karo.** Blade na hile to teeno 0 hain. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
