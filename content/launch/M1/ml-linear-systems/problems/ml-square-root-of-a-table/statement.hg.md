Ek music studio ek singer ko `n` microphones se record karta hai. Table `S` batati hai ki unka noise saath kaise chalta hai: $S_{ii}$ microphone $i$ ki noise power hai, aur $S_{ij}$ batata hai ki microphones $i$ aur $j$ kitna ek saath hiss karte hain. Isliye $S_{ij} = S_{ji}$.

`S` ka **root** ek `n × n` table `L` hai jisme diagonal ke upar zeros hain aur diagonal par **positive** numbers, aur $S = L L^\top$. Poora likhein to har $i, j$ ke liye

$$S_{ij} = \sum_{m=0}^{n-1} L_{im} \cdot L_{jm}$$

Root ek se zyada kabhi nahi hota. Kabhi kabhi ek bhi nahi hota, aur tab kisi asli noise ki aisi table ho hi nahi sakti. Us case mein studio jaanna chahta hai ki baat kahan tooti: sirf `S` ki pehli `k + 1` rows aur columns dekho, `k = 0, 1, 2, ...` ke liye. Pehla `k` jiske liye is kone ka root nahi hai, wahi **atki hui row** hai.

**`root_and_mix(S, b)` likho.** `S` ek `n × n` float array hai aur `b` `n` length ka 1-D float array. Ek pair return karo:

- `(L, w)` jab `S` ka root ho, jahan `w` wo 1-D array hai jiske liye $S w = b$: microphones ko mix karne ke weights;
- `(None, k)` jab root na ho, jahan `k` atki hui row hai, 0 se gini hui.

Rounding asli 0 ko `1e-15` jaisa kuch bana sakti hai. Isliye row tab bhi atki maani jaati hai jab uske diagonal number $L_{kk}$ ka **square** `S` ke sabse bade size ke $10^{-9}$ guna se zyada na nikle. Koi test is line ke paas nahi aata.

Steps khud banao aur inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
