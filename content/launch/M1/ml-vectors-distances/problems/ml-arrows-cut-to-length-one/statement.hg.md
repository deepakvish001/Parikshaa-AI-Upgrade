2-D array ki har row ko lambai 1 par scale karo, disha wahi rakhte hue.

Print me `d` numbers hain, har ink ka ek, positive ya negative. Ek hi photo ke halke aur gehre print ka **mix** same hota hai, isliye unhe **unit vectors** ke roop me compare karte hain:

$$\|x\| = \sqrt{x_1^2 + x_2^2 + \ldots + x_d^2} \qquad u = \frac{x}{\|x\|}$$

Yahan $\|x\|$ row $x$ ki lambai hai, $x_j$ ink $j$ ka number, aur $u$ is row ka jawab.

Poori zero wali row ki koi disha nahi, to wo **zeros hi rehti hai**. Baaki har row, kitni bhi chhoti ho, lambai 1 ke saath nikalni chahiye.

**`cut_to_one(prints)` likho.** `prints` `n` rows aur `d` columns wala 2-D float array hai, **har row ek print**.

**Same shape ka array return karo jisme har row ki lambai 1 ho.** Input ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
