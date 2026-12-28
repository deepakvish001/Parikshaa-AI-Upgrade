A chat app meets new words every minute: "bhai", "bhaiii", "bhaaai". A word list would never stop growing. So the app keeps no list. It has `B` numbered boxes, and a fixed sum on the letters of a word says which box the word goes to.

For a word with letters $c_1, c_2, \dots, c_m$ (each letter as its ASCII number, `a` is 97) the **hash** $h$ is made step by step:

$$h_0 = 3000000019, \qquad h_j = (15485863 \cdot h_{j-1} + c_j) \bmod 2^{32}$$

The last value $h = h_m$ gives two things:

- the **box**: $h \bmod B$, from 0 to $B - 1$;
- the **sign**: $-1$ if $h \ge 2^{31}$, otherwise $+1$.

For the word `a` the hash is 1795223494, so with `B = 5` it goes to box 4 with sign $+1$.

Each time a word stands in a chat, its sign is added to its box in the row of that chat. Two words in one box then often cancel a little instead of always adding up.

**Write `fill_boxes(chats, B)`.** `chats` is a list of lists of words. Return two things: the whole-number table of shape `(len(chats), B)`, and the number of **clashes**: the pairs of different words in the whole case that share a box, whatever their signs are. A word counts once for the clashes, however often it is written. Three different words in one box make 3 pairs. An empty chat has a row of zeros.

The program around your function reads the cases and prints the results.
