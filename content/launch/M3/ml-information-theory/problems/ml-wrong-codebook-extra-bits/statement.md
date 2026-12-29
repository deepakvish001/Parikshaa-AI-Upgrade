Return the average bits per message with an old codebook, and the bits wasted compared with a perfect one.

A codebook made for shares $q$ spends $\log_2 \frac{1}{q_i}$ bits on message $i$ (fractions allowed). This year's shares are $p$:

$$\text{old} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{q_i}$$

$$\text{best} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{p_i}$$

**Write `old_book_cost(new_counts, old_counts)`.** Both are 1-D whole number arrays of the same length; divide each by its sum to get $p$ and $q$.

**Return `old` and `old - best`**, the wasted bits per message.

If a message was sent this year but **never** last year, return `np.inf` for both. A message not sent this year costs nothing. Do not change the inputs. The surrounding program reads the cases and prints the results.
