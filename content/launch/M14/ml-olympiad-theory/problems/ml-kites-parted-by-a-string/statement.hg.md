Gino ki `d` dimensions mein `n` points ko linear classifier kitne red/blue tareekon se baant sakta hai jab uski boundary ko `g` fixed points se guzarna pade.

**`count_partings(n, d, g, q)` likho.** Classifier:

$$\text{red if } a \cdot x + b > 0, \quad \text{blue if } a \cdot x + b < 0, \quad a \cdot s + b = 0 \text{ for each post } s$$

$a$ koi bhi non-zero disha, $b$ koi bhi number, aur koi patang cut par nahi. Patang aur posts general position mein hain: unme se koi bhi `d + 1` ya kam affinely independent hain (`d = 2` ke liye: sab alag, koi teen ek line par nahi). **Parting** har patang ko red ya blue kehta hai; rang adla-badli alag parting hai. **Share** = (ban sakne wale partings) / $2^n$.

**Teen numbers return karo:** possible partings ki ginti ka natural log; share; aur sabse badi patang ginti jiske liye share abhi bhi kam se kam `q` ho, usi `d` aur `g` ke saath. `q` se `0.0000001` se kam neeche wala share pahuncha maana jaata hai.
