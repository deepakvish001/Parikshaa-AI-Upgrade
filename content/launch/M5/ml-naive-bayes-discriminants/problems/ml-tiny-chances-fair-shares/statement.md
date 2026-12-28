A long SMS has hundreds of words, and each word has a small chance in each class. The product of all these chances is far below the smallest number a float can hold, so a direct product becomes `0` for every class.

You get the prior $\pi_c$ of each class $c$ (its chance before reading) and a table of chances $q_{c,j}$, one for each class $c$ and each word place $j$. The weight $W_c$ of class $c$ is $\pi_c$ times all the chances in its row. Its share is

$$r_c = \frac{W_c}{\sum_{k} W_k}$$

**Write `class_shares(prior, P)`.** `prior` has shape `(K,)` and `P` has shape `(K, F)`. Return the `K` shares and the natural log of the total weight, $\log \sum_{k} W_k$. Both must be right even when every $W_c$ is far too small for a float.

A prior or a chance may be exactly `0`. Then that class has weight 0 and share 0. If **every** class has weight 0, return the priors unchanged as the shares and `-inf` as the log. Do not change the inputs.

The program around your function reads the cases and prints the results.
