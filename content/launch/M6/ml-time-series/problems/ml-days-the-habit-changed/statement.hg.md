Meera har din likhti hai ki usne kitne pages padhe. Hafton tak number ek value ke aas paas rehta hai, phir kuch hota hai (exams, naya library card) aur wo doosri value ke aas paas rehne lagta hai. Wo jaanna chahti hai ki kin dinon uski aadat badli, aur ye nahi chahti ki har aalsi Sunday badlaav gina jaaye.

Dinon $0, \ldots, n-1$ ko **aadaton** mein kaato: padosi dinon ke tukde jo milkar saare din dhak lete hain. Har aadat mein kam se kam `stay` din hote hain. Din $s, \ldots, e-1$ wali aadat ka kharch hai

$$C(s, e) = \sum_{i=s}^{e-1} (x_i - \bar{x})^2$$

jahan $x_i$ din $i$ ke pages hain aur $\bar{x}$ isi aadat ke apne dinon ka mean hai. Do aadaton ke beech har cut `price` aur jodta hai. $k$ aadaton mein $k - 1$ cuts hote hain:

$$\text{total} = \sum_{\text{habits}} C(s, e) + \text{price} \cdot (k - 1)$$

**`habit_starts(pages, price, stay)` likho.** `pages` poore numbers ka 1-D array hai. Sabse kam total wale plan mein har aadat ka pehla din, badhte kram mein (pehla hamesha 0 hai), aur wo total return karo.

**Barabari.** Jin totals ka farq `0.000001` se kam ho, wo barabar maane jaate hain. Barabar plans mein wo lo jiski **aakhri** aadat sabse pehle shuru hoti hai; wo bhi barabar ho to usse pehle wali aadat ko isi tarah dekho, aur aage bhi aise hi.

Input ko mat badalna.
