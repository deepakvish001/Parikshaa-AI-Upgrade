Sort raw SMS texts into `K` folders with multinomial Naive Bayes, learning from sorted SMS. A word that comes three times counts three times.

**Words.** Make the text lower case. A word is a longest run of the characters `a` to `z` and `0` to `9`; everything else only separates words. So `Don't PAY-pay` has the words `don`, `t`, `pay`, `pay`.

**Learning.** The vocabulary is the set of different words in the training SMS, of size $V$. In folder $c$, let $m_{c,w}$ be how often word $w$ comes in all, $M_c$ the number of all its words, and $n_c$ the number of its SMS. With $n$ training SMS and a given $\alpha$:

$$p_{c,w} = \frac{m_{c,w} + \alpha}{M_c + \alpha V}$$

**Scoring.** The score of folder $c$ adds one term for every word $w$ of the new SMS, repeats included. Words outside the vocabulary are **skipped** for every folder.

$$s_c = \log \frac{n_c}{n} + \sum_{w} \log p_{c,w}$$

A folder without any training SMS can never be chosen. If no word is left, only the folder shares decide.

**Write `sort_texts(texts, labels, K, alpha, new)`.** `texts` and `new` are lists of strings and `labels` holds the folder numbers, `0` to `K - 1`. **Return three things for each new SMS:** the chosen folder, its score (natural logs), and how many of its words were skipped, repeats included. Scores within `0.000000001` of the largest count as equal, and then the **smallest** folder number wins.
