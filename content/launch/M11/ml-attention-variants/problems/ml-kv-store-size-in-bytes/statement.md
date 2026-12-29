Work out **how many bytes a chat model's KV cache takes, and how many tokens fit** within a memory limit. For every token already read, each layer keeps some numbers.

The model is a dictionary `m` of whole numbers:

- `layers`: number of layers. The first `full` of them keep every token. Each of the others keeps only the last `window` tokens, or all of them while there are fewer.
- `heads` and `size`: the query heads and the numbers in one head.
- `groups`: how many heads have keys and values of their own. Query heads share them, so `groups` divides `heads`.
- `latent`: if it is 0, a layer keeps for each token one key and one value of `size` numbers for each group. If it is more than 0, the layer keeps **one** vector of `latent` numbers for the token instead, and nothing else.
- `bits`: bits for one number.

Every one of the `batch` chats has its own store with the same number of tokens.

**Write `store_size(m, batch, tokens, limit)`.** Return two whole numbers:

1. the bytes of the whole store after `tokens` tokens in each chat. Add up all the bits first, then round up to a whole byte once.
2. the largest number of tokens in each chat, 0 or more, for which the store takes at most `limit` bytes. If the store never passes `limit`, however long the chats get, return `-1`.
