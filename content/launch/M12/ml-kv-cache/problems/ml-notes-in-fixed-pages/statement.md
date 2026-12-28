A model server (here simulated on the CPU) keeps the keys and values of many chats in one pool of `P` **blocks**. Every block has `B` slots, one slot a token. A chat with `L` tokens uses a list of blocks: all of them full, except perhaps the last. Two chats may **share** a block. At the start all blocks are free.

Events come one by one:

- **`0 id n` (add):** a new chat `id` starts with `n` tokens in fresh blocks, as few as possible.
- **`1 id new` (fork):** a new chat `new` starts as a copy of chat `id`. It shares **all** blocks of `id`, the last one too, and needs no fresh block.
- **`2 id n` (grow):** chat `id` gets `n` more tokens. They first fill the empty slots of its last block, then go to fresh blocks. But if the last block has empty slots **and is shared** with another chat, nobody may write into it: chat `id` first swaps it for a fresh block of its own, holding a copy of the tokens. The other chats keep the old one. A full last block is never copied.
- **`3 id 0` (free):** chat `id` ends. A block goes back to the pool when no chat uses it any more.

An event is **refused** and changes nothing at all if it needs more fresh blocks than are free, if chat `id` does not exist (for fork, grow and free), or if the new chat (`id` for add, `new` for fork) already exists. An ended chat does not exist, so its number may be used again.

**Write `run_pool(P, B, kind, who, arg)`.** `kind`, `who` and `arg` are integer arrays with the three numbers of each event. Return three things: an array with the number of **used blocks** after each event, an array with the number of **wasted slots** after each event (empty slots in used blocks, a shared block counted once), and the number of refused events.

The program around your function reads the cases and prints the results.
