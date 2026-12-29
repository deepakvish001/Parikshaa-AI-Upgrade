Ek bahut simple rule, **dekhe hue dinon ka average bolo**, ko k-fold cross-validation se test karo, taaki har din ek baar test ho. Din pehle se mile hue hain.

`n` dinon ki list ko `k` blocks mein kaato, ek ke baad ek, bina kram badle. `n`, `k` ka multiple na ho to **pehle** `n mod k` blocks mein baakiyon se ek din zyada.

Round $j$ mein block $B_j$ test pile hai aur baaki din train pile. $m_j$ train pile ki average sale hai. Round ka error hai

$$E_j = \frac{1}{|B_j|} \sum_{i \in B_j} |y_i - m_j|$$

$y_i$ din $i$ ki sale hai aur $|B_j|$ block ke dinon ki ginti. Final score `k` errors ka seedha average hai, har round ka wazan barabar:

$$E = \frac{1}{k} \sum_{j=1}^{k} E_j$$

**`fold_errors(sales, k)` likho.** `sales` 1-D float array hai. Blocks ke kram mein **`k` errors** 1-D array mein **aur final score return karo**. Input mat badalna.
