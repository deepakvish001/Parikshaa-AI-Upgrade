Check karo ki test ke sawaal pehle se training pages me to nahi (contamination), n-gram overlap se.

Saara text **tokens** hai, 0 se 999 tak ke whole numbers. **m-gram** $m$ lagaataar tokens ka run hai; training data ka m-gram **ek** page ke andar hota hai (ek page se agle me kabhi nahi jaata).

$\ell$ tokens wale test item me $\ell - m + 1$ positions hain. Uska **overlap** hai

$$\text{overlap} = \frac{h}{\ell - m + 1}$$

jahan $h$ un positions ki ginti hai jinka m-gram training pages me kahin aata hai (positions ek ek ginte hain, to item me do baar aaya m-gram do baar ginta hai). Item **flagged** hota hai jab $100 \cdot h \ge \tau \cdot (\ell - m + 1)$.

Har item ye bhi batata hai ki model ne sahi (1) ya galat (0) jawab diya.

**`contamination(pages, items, right, m, tau)` likho.** `pages` aur `items` 1-D integer arrays ki lists hain, `right` 0 aur 1 ka 1-D array. **Return karo** items ke overlaps, flagged items ki ginti, **saare** items par accuracy (`right` ka mean), aur **not** flagged items par accuracy; sab flagged hon to wo aakhri $-1$ hai.
