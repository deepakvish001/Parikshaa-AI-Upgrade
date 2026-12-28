Many chats open with the same words, for example the same long instruction. The keys and values of a common opening need to be computed only once, if the server keeps them. (All of this is simulated on the CPU.)

Each request is a list of token numbers. It is cut into **whole blocks** of `B` tokens from the start; the tokens left over at the end are ignored. The memory is a **tree of blocks**. A block's place depends on everything before it: the same `B` tokens after two different openings are two different entries. The tree holds at most `C` blocks and is empty at first.

Request number $r = 1, 2, 3, \ldots$ is served like this:

1. **Match.** Walk down from the root along the request's blocks as long as they are in the tree. The number of blocks found is the **hit count** of the request.
2. **Insert.** Put in the missing blocks one by one, in order, each below the one before. If the tree already holds `C` blocks, first remove one block: among all **leaves** (blocks with nothing below them) that are **not on the path of the current request**, the one whose last use is the oldest. If there is no such leaf, stop: the remaining blocks of this request are not stored.

The **last use** of a block is the number of the latest request that found it or put it in. The blocks with the same last use all lie on one path, so two leaves never have the same last use.

**Write `shared_hits(prompts, B, C)`.** `prompts` is a list of 1-D integer arrays, one a request; an array may be shorter than `B`. Return an array with the hit count of every request, and the number of blocks in the tree at the end.

The program around your function reads the cases and prints the results.
