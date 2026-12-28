Raghu drives visitors around a weekly village haat. Many of them say "take me anywhere". He keeps a score for each of the `k` stalls and wants good stalls to get more visitors, but every stall to have some chance. So stall `i` gets the share

$$p_i = \frac{\exp(s_i / \tau)}{\sum_{j} \exp(s_j / \tau)}$$

where $s_i$ is its score and $\tau$, the **temperature**, says how freely he spreads people. A small $\tau$ sends nearly everyone to the best stall; a large one treats all stalls alike.

To pick a stall for one visitor he uses a given number `u` from 0 to 1. Lay the shares end to end in the order of the stalls: stall 0 first, then stall 1, and so on. The visitor goes to the **first stall where the running total of the shares is greater than `u`**.

Scores are sales in rupees, so they can be as large as a million, and the shares must still be right.

**Write `send_visitors(scores, tau, draws)`.** `scores` and `draws` are 1-D float arrays and `tau` is a positive number. Return the array of `k` shares and the array of the stalls picked, one for each number in `draws`. Do not change the inputs.

The program around your function reads the cases and prints the results.
