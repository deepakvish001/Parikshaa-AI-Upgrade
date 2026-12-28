A travel desk's helper sends its chat to a model again and again, but the model reads at most `budget` tokens. When the chat gets too long, the oldest messages are folded into one short summary.

The chat has `n` messages. Message $i$ has `tokens[i]` tokens. Message 0 is the desk's **system note**. A message that holds the result of a tool has `link[i]`, the number of the message that made the call; every other message has `link[i] = -1`.

At a moment $m$ the chat holds the messages $0$ to $m-1$. The helper chooses a **cut** $p$ with $1 \le p \le m-1$ and sends:

- the system note, always;
- a summary of the messages $1$ to $p-1$. If $p = 1$ there is no summary and it takes 0 tokens. Otherwise, with $F$ the tokens of those messages together, it takes

$$\text{head} + \left\lceil \frac{F}{\text{shrink}} \right\rceil$$

- the messages $p$ to $m-1$ as they are.

A result must never be sent without its call. So a cut is not allowed when a kept message $i \ge p$ has a call with $0 \le$ `link[i]` $< p$.

**Write `remember(tokens, link, moments, budget, head, shrink)`.** For each $m$ in `moments` find the **smallest** allowed cut whose whole prompt has at most `budget` tokens. Return an integer array of shape `(q, 3)`: the cut, the tokens of the summary and the tokens of the whole prompt. If no cut fits, the row is `-1 0 0`. Each moment is worked out from the full chat, not from an earlier summary. Do not change the inputs.

At every moment asked about, all results of the calls made so far have come. There can be 20,000 messages and 20,000 moments.
