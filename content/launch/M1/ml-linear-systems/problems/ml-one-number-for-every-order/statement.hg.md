Ek carpenter ki workshop `n` items banati hai aur uske paas kaam ke `n` tareeke hain. Ek ghante mein tareeka $j$ item $i$ ke $A_{ij}$ pieces banata hai. Negative number ka matlab hai ki wo us item ke pieces kharch karta hai. Tareeke $j$ ka ek ghanta $c_j$ rupaye ka hai.

Ek order har item $i$ ke $b_i$ pieces maangta hai. Ghante $x_j$ se theek utna hi banna chahiye, aur cost un ghanton se nikalti hai:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i \qquad \text{cost} = \sum_{j=0}^{n-1} c_j \cdot x_j$$

Ghante sirf kaagaz par plan hain, isliye wo fraction ya negative ho sakte hain. `A` mein har order ke liye hamesha theek ek plan hota hai.

Iske liye ek program taiyaar hai, par workshop use ek note ke saath lauta deti hai:

- "Do items mein bhi cost thodi galat hai. Sau items mein kai rupaye galat hai."
- "Teen orders turant aa jaate hain. 30000 orders aur 150 items mein bahut der rukna padta hai, jabki `A` aur `c` sabke liye wahi hain."

**`order_costs(A, c, items, counts)` ko theek karo.** `A` ek `n × n` float array hai aur `c` ki length `n` hai. `items` aur `counts` `k × m` integer arrays hain, har order ki ek row: order `r` har `s` ke liye item `items[r, s]` ke `counts[r, s]` pieces maangta hai. Ek order mein wahi item do baar aa sakta hai; tab uske pieces jud jaate hain. `k` costs ka 1-D array return karo, bina rounding ke. Inputs ko mat badalna.

NumPy ka sab kuch chalega, `np.linalg` bhi. Zaroori ye hai ki cost sahi ho aur bhaari kaam har order ke liye dobara na ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
