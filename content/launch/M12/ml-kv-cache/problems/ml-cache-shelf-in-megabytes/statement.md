When a language model writes, it keeps notes about every token it has read, so that it need not read them again. This store of notes is called the **KV cache**. We only do the sum here; no model runs.

For one token, **each layer** and **each key-value head** keeps two rows, one *key* and one *value*. Each row has `head_size` numbers, and each number takes `bits` bits:

$$\text{bits per token} = 2 \cdot \text{layers} \cdot \text{kv\_heads} \cdot \text{head\_size} \cdot \text{bits}$$

A batch holds several requests. The simple server gives **every** request a shelf as long as the **longest** request of the batch, so short requests leave empty places.

Here 8 bits are 1 byte and 1 MB is $2^{20} = 1048576$ bytes.

**Write `shelf_size(layers, kv_heads, head_size, bits, lengths, room)`.** `lengths` is a 1-D integer array with the number of tokens of each request. Return three things:

1. `reserved`: the MB of the whole shelf, empty places included;
2. `used`: the MB that really hold notes;
3. `longest`: the largest whole number of tokens such that the same number of requests, **each** with that many tokens, fits in `room` MB. Exactly full still fits. It can be 0.

The first two are not rounded by you. The program around your function reads the cases and prints the results.
