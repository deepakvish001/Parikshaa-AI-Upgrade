Indore ki ek kirana dukaan ne `n` dinon ki bikri likhi hai, aise kram mein jo pehle se mila hua hai. Maalik ke paas kisi din ki bikri guess karne ka ek bahut simple rule hai: **jo din dekhe hain unka average bol do**. Itne kam dinon mein ek akeli test pile kismat par tiki hoti. Isliye har din ek baar test pile mein aana chahiye.

Dinon ki list ko `k` blocks mein kaato, ek ke baad ek, kram badle bina. Jab `n`, `k` ka multiple na ho, to **pehle** `n mod k` blocks ko baaki se ek din zyada milta hai.

Phir `k` rounds karo. Round $j$ mein block $B_j$ test pile hai aur baaki saare din train pile. $m_j$ train pile ki average bikri hai. Round ka error usse average doori hai:

$$E_j = \frac{1}{|B_j|} \sum_{i \in B_j} |y_i - m_j|$$

Yahan $y_i$ din $i$ ki bikri hai aur $|B_j|$ block ke dinon ki ginti. Final score `k` errors ka seedha average hai, har round ka vazan barabar:

$$E = \frac{1}{k} \sum_{j=1}^{k} E_j$$

**`fold_errors(sales, k)` likho.** `sales` 1-D float array hai. Blocks ke kram mein `k` errors ka 1-D array return karo, aur final score. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
