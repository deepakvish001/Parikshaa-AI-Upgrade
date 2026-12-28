Patna ki ek book app har search ke liye books ki list dikhati hai. Ek search ke liye kai books achhi ho sakti hain, isliye sirf pehli achhi book dekhna kaafi nahi. Team ko aisa score chahiye jo tab badhe jab **saari** achhi books upar aayein.

Ek search ke liye $h_j$ pehli $j$ jagahon mein achhi books ki ginti hai. Jis jagah par achhi book hai, wahan **precision** $h_j / j$ hai. $G$ is search ki achhi books ki ginti hai **poori dukaan** mein. Unmein se kuch shayad kabhi dikhayi hi nahi gayi, phir bhi wo $G$ mein ginti hain. Tab

$$\text{AP}(k) = \frac{1}{\min(k, G)} \sum_{j \le k,\ j\ \text{good}} \frac{h_j}{j}$$

Sirf pehli $k$ jagahein padhi jaati hain. List $k$ se chhoti ho to poori list padhi jaati hai. Example: $k = 5$, $G = 4$ aur sirf ek achhi book dikhi, jagah 1 par, to score $1/4$ hai.

Jis search ka $G = 0$ hai uska koi sahi score nahi, isliye wo **chhod di jaati hai**. Jis search ka $G > 0$ hai par kuch achha nahi dikha, ya kuch bhi nahi dikha, uska score 0 hai aur wo **gini jaati hai**.

**`mean_ap(rel, lengths, totals, k)` likho.** Lists ki lambai alag alag hai, isliye sab ek ke baad ek 0 aur 1 ke ek 1-D array `rel` mein rakhi hain. Search `i` ke paas agli `lengths[i]` values hain, jo zero bhi ho sakti hain. `totals[i]` uska $G$ hai. Gini hui searches par AP ka mean return karo, aur ye bhi ki kitni gini gayi. Koi search na gini jaaye to mean `0.0` hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
