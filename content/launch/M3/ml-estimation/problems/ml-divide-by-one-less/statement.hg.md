Ek clinic mein `N` patients hain, aur har ek ka fever ek parchi par likh kar box mein rakha hai. Box ka **true spread** saari `N` parchiyon ki apne mean $\mu$ se squared doori ka mean hai:

$$\sigma^2 = \frac{1}{N} \sum_{j=1}^{N} (v_j - \mu)^2$$

Ek student poora box nahi padh sakti. Wo ek parchi nikalti hai, value likhti hai, parchi **wapas daal deti hai**, aur aisa `n` baar karti hai, isliye wahi parchi dobara aa sakti hai. Apni values $x_1, \ldots, x_n$ se, jinka mean $\bar{x}$ hai, wo whole number $c$ wale rule se spread ka andaza lagati hai:

$$G = \frac{1}{n - c} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

$G$ har koshish mein badalta hai. Nikalne ke saare $N^n$ ordered tareeke barabar likely hain.

**`average_guess(values, n, c)` likho.** `values` 1-D float array hai jisme `N` parchiyan hain. Do numbers return karo:

1. nikalne ke saare $N^n$ tareekon par $G$ ka average;
2. wo average minus $\sigma^2$. Rule kam andaza lagata ho to ye negative hota hai.

Tareeke itne zyada hain ki ek ek karke nahi dekh sakte: pehle kaagaz par chhota formula nikalo, phir use code mein likho. Barabar value wali parchiyan bhi alag parchiyan hain. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
