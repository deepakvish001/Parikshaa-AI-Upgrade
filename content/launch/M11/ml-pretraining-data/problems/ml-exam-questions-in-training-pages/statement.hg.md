Archive par train hua model padhne ke sawaalon ke ek set par test hoga. Agar koi sawaal pehle se training pages mein hai, to model bas uska jawab yaad kar sakta hai, aur test score zarurat se zyada bata deta hai. Isliye har test item ko pages se milaya jaata hai.

Saara text pehle hi **tokens** mein badla ja chuka hai, 0 se 999 tak ke poore numbers. **m-gram** $m$ lagataar tokens ki run hai; training data ka m-gram **ek hi** page ke andar hota hai (wo kabhi ek page se agle page mein paar nahi jaata).

$\ell$ tokens wale test item mein $\ell - m + 1$ positions hain. Uska **overlap** hai

$$\text{overlap} = \frac{h}{\ell - m + 1}$$

jahan $h$ un positions ki ginti hai jinka m-gram training pages mein kahin bhi hai (positions ek ek karke gini jaati hain, isliye item mein do baar aaya m-gram do baar ginta hai). Item **flag** hota hai jab $100 \cdot h \ge \tau \cdot (\ell - m + 1)$.

Har item ye bhi batata hai ki model ne use sahi (1) kiya ya galat (0).

**`contamination(pages, items, right, m, tau)` likho.** `pages` aur `items` 1-D integer arrays ki lists hain, `right` 0 aur 1 ka 1-D array. Items ke overlaps, flag hue items ki ginti, **saare** items par accuracy (`right` ka mean), aur jo items flag **nahi** hue unpar accuracy return karo; agar har item flag ho gaya to wo aakhri $-1$ hai.
