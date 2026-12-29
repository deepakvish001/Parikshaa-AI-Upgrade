**Find what is wrong and repair `agent_loss(logits, tokens, by_agent)`.** A help desk trains a language model to speak like the agent, not the customer, so only the agent's words count in the loss.

`tokens` has shape `(B, T)`: `B` talks with `T` words each. `by_agent` has the same shape and holds 1 where the agent said the word and 0 elsewhere. `logits` has shape `(B, T, V)`: `logits[b, t]` are the `V` scores given after the model has read the words `0` to `t` of talk `b`, its guess for the **next** word. The softmax of the scores gives the probabilities:

$$p_{b,t}(v) = \frac{\exp(\text{logits}_{b,t,v})}{\sum_{u} \exp(\text{logits}_{b,t,u})}$$

The loss of one word is minus the natural log of the probability it got **before it was read**. The loss of the batch is the mean of this over **all agent words of all talks together**. The first word of a talk has no guess before it, so it never counts, whoever said it. If no word counts, the loss is 0.

The starter runs, but its numbers are strange:

- A model that only repeats the word it has just read gets a loss of almost 0.
- When customers write longer messages, the loss falls, though the model guesses the agent's words no better.

It must return the loss described above. Do not change the inputs.
