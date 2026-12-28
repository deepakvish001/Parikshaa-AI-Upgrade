A hill radio station sends a fixed set of messages, such as "all well" or "send jeep". Common messages have short codes and rare ones have long codes. A codebook made for shares $q$ spends $\log_2 \frac{1}{q_i}$ bits on message $i$ (we allow fractions of a bit).

The book in use was made from **last year's** counts. This year the messages come in other shares $p$. The average number of bits per message is now

$$\text{old} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{q_i}$$

A new book, made for this year's own shares, would need

$$\text{best} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{p_i}$$

**Write `old_book_cost(new_counts, old_counts)`.** Both are 1-D arrays of whole numbers with the same length; divide each by its own sum to get $p$ and $q$. Return `old` and `old - best`, the bits wasted per message.

If a message was sent this year but **never** last year, the old book has no code for it: return `np.inf` for both numbers. A message not sent this year costs nothing, whatever last year's count was. Do not change the inputs.

The program around your function reads the cases and prints the results.
