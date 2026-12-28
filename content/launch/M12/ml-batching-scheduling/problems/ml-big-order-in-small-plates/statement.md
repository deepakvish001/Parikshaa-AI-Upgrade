A cook who makes one huge order in a single go leaves all other tables waiting. A model server has the same trouble: reading one very long prompt in one step freezes every answer that is being written. The cure is a **budget**: long prompts are read in pieces, a few tokens in each step. You simulate this on the CPU.

Request i arrives at time `arrive[i]` (milliseconds), has a prompt of `prompt[i]` tokens and gets `need[i]` tokens as its answer. The arrivals never fall. The server works in steps, one after the other. A step that starts at time T is filled like this:

1. **Answers first.** Every request whose prompt was completely read in an earlier step and that still misses tokens gets **one** token. Each counts as one token of work. This happens for all of them, even if they are more than `budget`.
2. **Then prompts.** If the answers used d tokens, `budget − d` are left (nothing if d is larger). They go to the prompts that are not completely read, of requests with `arrive[i] ≤ T`, in the order of the input: the first takes as much as it can use, what is left goes to the next, and so on.

If a step has w tokens of work in all (answers and prompt pieces), it lasts

$$a + c \cdot w \ \text{ms}$$

All its tokens come out at the **end** of the step. A request whose prompt is completely read in a step also gets its **first** token at the end of that same step, without extra work; it takes part as an answer from the next step on, if it needs more tokens. The next step starts right away. If there is nothing to do, the server waits for the next arrival.

**Write `small_plates(arrive, prompt, need, budget, a, c)`.** The first three are 1-D whole-number arrays. Return an array with the time of the first token of every request, and the **longest gap**: the largest time between one token and the next one of the same request, over all requests. If no request gets two tokens, it is 0. All answers are whole numbers. Do not change the inputs.

The program around your function reads the cases and prints the results.
