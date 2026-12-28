A wholesaler finds bills with the shop's name torn off. Every shopkeeper spells in his own way, so she compares each torn bill with the old bills of every shop. She has a program for this. **Long bills always go to the first shop**, whoever wrote them. Some short ones do too, for a reason of its own. There is more than one fault.

A bill is a word of small letters and `-`, which makes `V = 27` symbols. Each bill also has a start mark in front of it, which is not a symbol of its own. For one shop, $N(a, b)$ counts how often symbol $b$ came **right after** $a$ in its old bills, where $a$ may be the start mark. Every bill is counted alone: its last symbol has nothing after it. The shop's chance to write $b$ after $a$ is

$$P(b \mid a) = \frac{N(a, b) + \alpha}{\sum_{b'} N(a, b') + \alpha V}$$

The chance of a whole bill is the product of these chances over all its symbols, the first one after the start mark included. The shop with the largest chance is taken as the writer.

**Repair `whose_bills(old, new, alpha)`.** `old` is a list with one list of old bills a shop, `new` is a list of torn bills, and `alpha` is a float above 0. For each torn bill, in order, return the pair of the shop's number (counted from 0) and the **natural logarithm** of the bill's chance at that shop. If the logarithms of several shops differ from the best by at most `0.000000001`, take the smallest number among them, and return its logarithm.

The starter holds the whole broken program.
