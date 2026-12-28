A language model has `layers` layers. Each layer has a team of `experts` tutors and a router that sends every token to `k` of them. The model is too big for one machine, so the tutors are spread out. Work out the bill before you rent anything.

**The parameters**

- A tutor has two tables, `d` by `h` and `h` by `d`, and two rows of offsets with `h` and `d` numbers.
- The router of a layer is one table, `d` by `experts`, without offsets. It must score **all** tutors for every token.
- Everything else in the model has `shared` parameters in total.

**The machines**

- In every layer the tutors are dealt out over the `machines` machines as evenly as possible: two machines differ by at most one tutor, and the same machine is the fullest in every layer.
- The routers and the shared part are copied to every machine. One number takes `width` bytes.
- Every machine starts a step with `tokens` tokens of its own. In each layer a token visits `k` tutors. For a tutor on another machine, `d` numbers travel there and `d` numbers come back. A tutor on the token's own machine is free.
- The routing is even: in each layer, each machine's `tokens * k` visits are shared equally among all `experts` tutors. The shares may be fractions, but the total below is always whole.

**Write `tutor_bill(d, h, layers, experts, k, shared, width, machines, tokens, memory)`.** Return five whole numbers:

1. all parameters of the model, each counted once;
2. the active parameters, those used for one token: the shared part, all routers and `k` tutors in each layer;
3. the bytes stored on the fullest machine;
4. the bytes sent between machines in one step, all machines and layers together;
5. the smallest number of machines for which the fullest one stores at most `memory` bytes, or `0` if no number is enough.

Point 5 does not depend on `machines`. The numbers can pass $10^{17}$ and must be exact.
