Ek recipe book ko words mein kaat diya gaya hai. Book ka har word do numbers se likha hai: `recipe[i]`, yaani wo kis recipe mein hai, aur `word[i]`, yaani word list mein uski jagah. Jo word list mein nahi hai, uska `word[i] = -1` hai.

Book ke liye ek **count table** chahiye: har recipe ki ek row, list ke har word ka ek column. Row $d$ aur column $w$ ka cell batata hai ki word $w$ recipe $d$ mein kitni baar aaya hai:

$$T_{d,w} = \#\{i : \text{recipe}_i = d,\ \text{word}_i = w\}$$

Editor ka code yahi karne ke liye hai, par cook khush nahi hai. Jis recipe mein "namak" paanch baar likha hai, wahan bhi 1 dikhta hai. Jin recipes mein har word ek hi baar aata hai, wo sahi aati hain.

**Galti dhoondho aur `count_table(recipe, word, n_recipes, n_words)` ko theek karo.** `recipe` aur `word` barabar lambai ke 1-D whole-number arrays hain. `(n_recipes, n_words)` shape ki table whole numbers mein return karo. `-1` wale words kahin nahi gine jaate. Jis recipe mein koi jaana hua word nahi, uski row zeros ki hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur tables print karta hai.
