Turn `k` stall scores into softmax shares, and pick a stall for each given random number.

**Write `send_visitors(scores, tau, draws)`.** `scores` and `draws` are 1-D float arrays; `tau` > 0 is the **temperature**. Stall `i` gets the share

$$p_i = \frac{\exp(s_i / \tau)}{\sum_{j} \exp(s_j / \tau)}$$

where $s_i$ is its score. A small $\tau$ sends nearly everyone to the best stall; a large one treats all alike.

For a number `u` from 0 to 1, lay the shares end to end: stall 0 first, then stall 1, and so on. Pick the **first stall where the running total of shares is greater than `u`**.

Scores are sales in rupees and can be as large as a million; the shares must still be right.

**Return the array of `k` shares, and the array of picked stalls**, one for each number in `draws`. Do not change the inputs.
