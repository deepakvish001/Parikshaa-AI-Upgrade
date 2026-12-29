Word count table banane wale code mein **galti dhoondho**.

Recipe book ka har word `recipe[i]` (kaunsi recipe) aur `word[i]` (word list mein jagah) se diya hai. List mein na hone wale word ka `word[i] = -1` hai. Table mein har recipe ki ek row aur list ke har word ka ek column hai:

$$T_{d,w} = \#\{i : \text{recipe}_i = d,\ \text{word}_i = w\}$$

Jo recipe "namak" paanch baar kehti hai uske liye 1 dikhta hai. Har word ek hi baar use karne wali recipes sahi aati hain.

**`count_table(recipe, word, n_recipes, n_words)` theek karo.** `recipe` aur `word` same length ke 1-D whole-number arrays hain. `(n_recipes, n_words)` shape ki whole numbers ki table return karo. `-1` wale words kahin nahi gine jaate. Bina jaane word wali recipe ki row zeros. Inputs ko mat badalna.
