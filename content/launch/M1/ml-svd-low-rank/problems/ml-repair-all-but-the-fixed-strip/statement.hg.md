Ek map office ek ghaati ki heights table `A` mein rakhta hai, jisme `m` rows aur `n` columns hain. Wo table ki jagah aisi table chahta hai jo rakhne mein aasaan ho: (ek column) guna (ek row) jaisi zyada se zyada `k` tables ka sum. Aisi table ko **simple** kaho.

Par pehle `p` columns chhap kar bik chuke hain. **Unhe bilkul waisa hi rehna hai.** Sirf baaki `n - p` columns badal sakte hain.

Saari rows ki ahmiyat ek jaisi nahi hai. Row $i$ ka care number $w_i$ hai, jo road wali jagah bada hota hai. Agar table ka daayaan hissa $R$ badal kar $S$ ho jaaye, to damage hai

$$\text{damage} = \sum_{i=1}^{m} w_i \sum_{j} (R_{ij} - S_{ij})^2$$

**`repair_map(A, p, k, w)` likho.** Daayaan hissa $S$ nikalo, ek `(m, n - p)` array, taaki poori table, yaani biki hui patti aur uske baad $S$, simple ho aur damage sabse kam ho. $S$ aur damage return karo. Agar biki hui patti akele hi simple nahi hai, to koi repair nahi hai: `None` return karo.

Patti ke columns ek doosre ki copy ya mix ho sakte hain.
