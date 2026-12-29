Saare mumkin samples par spread ke andaaze ka average aur uska bias lautao.

Box me `N` values hain, mean $\mu$; **asli spread**:

$$\sigma^2 = \frac{1}{N} \sum_{j=1}^{N} (v_j - \mu)^2$$

`n` values **wapas rakh kar** nikali jaati hain: $x_1, \ldots, x_n$, mean $\bar{x}$. Andaaza:

$$G = \frac{1}{n - c} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

$c$ poora number. Saare $N^n$ ordered draws barabar likely.

**`average_guess(values, n, c)` likho.** `values` `N` values ka 1-D float array hai.

**Do numbers return karo:**

1. saare $N^n$ draws par $G$ ka average;
2. wo average minus $\sigma^2$ (rule kam andaaza de to negative).

Draws ginne ke liye bahut zyada hain: pehle kaagaz par chhota formula nikaalo. Barabar values bhi alag parchiyan hain. Input ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
