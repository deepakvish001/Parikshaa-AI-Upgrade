An old newspaper archive is being cleaned. Broken scans look **strange** to a small language model, and pages of one repeated line look too **plain**. Only the middle is kept.

Words are whole numbers from `0` to `V - 1`. The model learns from **trusted** pages. Let $N$ be the number of words in all trusted pages, $c(b)$ how often word $b$ is there, $c(a,b)$ how often $b$ comes right after $a$ **inside one page**, and $f(a) = \sum_b c(a,b)$. Then

$$P_1(b) = \frac{c(b) + 1}{N + V}$$

$$P(b \mid a) = \frac{c(a,b) + \alpha \cdot P_1(b)}{f(a) + \alpha}$$

For a page $w_1, \dots, w_L$ the first word has the chance $p_1 = P_1(w_1)$ and every later word $p_i = P(w_i \mid w_{i-1})$. The **perplexity** of the page, with the natural logarithm, is

$$\text{ppl} = \exp\left(-\frac{1}{L} \sum_{i=1}^{L} \log p_i\right)$$

Now sort the perplexities of the `M` pages to be judged, smallest first, and number the places from 0. The lower line is the value at place $\lfloor low \cdot (M-1) / 100 \rfloor$, the upper line the value at place $\lceil high \cdot (M-1) / 100 \rceil$. A page is kept when its perplexity is between the two lines, **both included**. A perplexity closer to a line than one part in $10^9$ counts as equal to it.

**Write `keep_middle(trusted, pages, V, alpha, low, high)`.** `trusted` and `pages` are lists of 1-D integer arrays. Return the array of perplexities, in the order of `pages`, and the numbers of the kept pages, counted from 0, in rising order.
